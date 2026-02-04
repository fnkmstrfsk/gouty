import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(null);
    }

    // Fetch user data
    const { data: userData } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    // Fetch user skills
    const { data: userSkills } = await supabase
      .from('user_skills')
      .select('skill_name, times_practiced')
      .eq('user_id', user.id)
      .order('times_practiced', { ascending: false })
      .limit(10);

    // Count completed recipes
    const { count: recipesCompleted } = await supabase
      .from('user_completions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id);

    return NextResponse.json({
      name: userData?.name || user.user_metadata?.name || null,
      email: user.email,
      subscription_plan: userData?.subscription_plan || 'free',
      subscription_status: userData?.subscription_status || null,
      subscription_period_end: userData?.subscription_period_end || null,
      streak_count: userData?.streak_count || 0,
      recipes_completed: recipesCompleted || 0,
      skills: userSkills?.map((s) => ({
        name: s.skill_name,
        times_practiced: s.times_practiced,
      })) || [],
      dietary_restrictions: userData?.dietary_restrictions || [],
    });
  } catch (error) {
    console.error('Profile GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
