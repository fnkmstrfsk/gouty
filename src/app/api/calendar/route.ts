import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('start');
    const endDate = searchParams.get('end');

    if (!startDate || !endDate) {
      return NextResponse.json({ error: 'Start and end dates are required' }, { status: 400 });
    }

    // Skip Supabase if not configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json({ entries: [], ingredients: [] });
    }

    const supabase = await createClient();

    // Get user if authenticated
    const { data: { user } } = await supabase.auth.getUser();

    // Fetch calendar entries with recipes
    const { data: entries, error: entriesError } = await supabase
      .from('recipe_calendar')
      .select(`
        id,
        date,
        recipe_id,
        recipes (
          id,
          title,
          image_url,
          ingredients
        )
      `)
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: true });

    if (entriesError) {
      console.error('Calendar entries error:', entriesError);
      return NextResponse.json({ error: 'Failed to fetch calendar entries' }, { status: 500 });
    }

    // Get completions for the user
    let completions: string[] = [];
    if (user) {
      const { data: userCompletions } = await supabase
        .from('user_completions')
        .select('recipe_id')
        .eq('user_id', user.id)
        .gte('completed_at', startDate)
        .lte('completed_at', endDate + 'T23:59:59');

      completions = userCompletions?.map((c) => c.recipe_id) || [];
    }

    // Format entries - handle case where recipes could be an array due to Supabase join
    const formattedEntries = entries?.map((entry) => {
      const recipe = Array.isArray(entry.recipes) ? entry.recipes[0] : entry.recipes;
      return {
        id: entry.id,
        date: entry.date,
        recipe: {
          id: recipe?.id || entry.recipe_id,
          title: recipe?.title || 'Unknown Recipe',
          image_url: recipe?.image_url,
        },
        completed: completions.includes(entry.recipe_id),
      };
    }) || [];

    // Aggregate ingredients from all recipes in the week
    const ingredientMap = new Map<string, Ingredient>();
    entries?.forEach((entry) => {
      const recipe = Array.isArray(entry.recipes) ? entry.recipes[0] : entry.recipes;
      const recipeIngredients = recipe?.ingredients as Ingredient[] || [];
      recipeIngredients.forEach((ing) => {
        const key = `${ing.name}-${ing.unit}`;
        if (ingredientMap.has(key)) {
          const existing = ingredientMap.get(key)!;
          existing.quantity += ing.quantity;
        } else {
          ingredientMap.set(key, { ...ing });
        }
      });
    });

    const ingredients = Array.from(ingredientMap.values()).sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    return NextResponse.json({
      entries: formattedEntries,
      ingredients,
    });
  } catch (error) {
    console.error('Calendar API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
