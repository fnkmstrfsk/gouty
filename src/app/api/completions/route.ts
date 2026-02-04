import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { recipe_id, rating, notes, skills_learned } = body;

    if (!recipe_id) {
      return NextResponse.json({ error: 'Recipe ID is required' }, { status: 400 });
    }

    // Start a transaction-like operation
    // 1. Insert completion record
    const { data: completion, error: completionError } = await supabase
      .from('user_completions')
      .insert({
        user_id: user.id,
        recipe_id,
        rating,
        notes,
      })
      .select()
      .single();

    if (completionError) {
      console.error('Completion error:', completionError);
      return NextResponse.json({ error: 'Failed to record completion' }, { status: 500 });
    }

    // 2. Update user skills
    if (skills_learned && skills_learned.length > 0) {
      for (const skill of skills_learned) {
        // Try to update existing skill
        const { data: existingSkill } = await supabase
          .from('user_skills')
          .select('*')
          .eq('user_id', user.id)
          .eq('skill_name', skill)
          .single();

        if (existingSkill) {
          // Increment times practiced
          await supabase
            .from('user_skills')
            .update({ times_practiced: existingSkill.times_practiced + 1 })
            .eq('id', existingSkill.id);
        } else {
          // Insert new skill
          await supabase.from('user_skills').insert({
            user_id: user.id,
            skill_name: skill,
            times_practiced: 1,
          });
        }
      }
    }

    // 3. Update streak
    const today = new Date().toISOString().split('T')[0];
    const { data: userData } = await supabase
      .from('users')
      .select('streak_count, streak_last_date')
      .eq('id', user.id)
      .single();

    let newStreak = 1;
    if (userData) {
      const lastDate = userData.streak_last_date;
      if (lastDate) {
        const lastDateObj = new Date(lastDate);
        const todayObj = new Date(today);
        const diffDays = Math.floor(
          (todayObj.getTime() - lastDateObj.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (diffDays === 0) {
          // Already cooked today, keep streak
          newStreak = userData.streak_count;
        } else if (diffDays === 1) {
          // Consecutive day, increment streak
          newStreak = userData.streak_count + 1;
        }
        // If diffDays > 1, streak resets to 1
      }
    }

    // Update user streak
    await supabase
      .from('users')
      .update({
        streak_count: newStreak,
        streak_last_date: today,
      })
      .eq('id', user.id);

    return NextResponse.json({
      completion,
      streak: newStreak,
      skills_updated: skills_learned?.length || 0,
    });
  } catch (error) {
    console.error('Completions API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const recipeId = searchParams.get('recipe_id');

    let query = supabase
      .from('user_completions')
      .select('*, recipes(*)')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false });

    if (recipeId) {
      query = query.eq('recipe_id', recipeId);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: 'Failed to fetch completions' }, { status: 500 });
    }

    return NextResponse.json({ completions: data });
  } catch (error) {
    console.error('Completions GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
