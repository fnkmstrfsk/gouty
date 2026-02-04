import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { z } from 'zod';

const recipeQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(20),
  cuisine: z.string().optional(),
  difficulty: z.coerce.number().min(1).max(5).optional(),
  search: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = recipeQuerySchema.parse({
      page: searchParams.get('page') || 1,
      limit: searchParams.get('limit') || 20,
      cuisine: searchParams.get('cuisine') || undefined,
      difficulty: searchParams.get('difficulty') || undefined,
      search: searchParams.get('search') || undefined,
    });

    const supabase = await createClient();
    const offset = (query.page - 1) * query.limit;

    let dbQuery = supabase
      .from('recipes')
      .select('*', { count: 'exact' })
      .range(offset, offset + query.limit - 1)
      .order('created_at', { ascending: false });

    if (query.cuisine) {
      dbQuery = dbQuery.eq('cuisine', query.cuisine);
    }

    if (query.difficulty) {
      dbQuery = dbQuery.eq('difficulty', query.difficulty);
    }

    if (query.search) {
      dbQuery = dbQuery.ilike('title', `%${query.search}%`);
    }

    const { data, error, count } = await dbQuery;

    if (error) {
      throw error;
    }

    return NextResponse.json({
      data: data || [],
      total: count || 0,
      page: query.page,
      limit: query.limit,
      hasMore: (count || 0) > offset + query.limit,
    });
  } catch (error) {
    console.error('Recipes API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch recipes' },
      { status: 500 }
    );
  }
}

const createRecipeSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1),
  prep_time_minutes: z.number().min(0),
  cook_time_minutes: z.number().min(0),
  base_servings: z.number().min(1),
  difficulty: z.number().min(1).max(5),
  cuisine: z.string(),
  tags: z.array(z.string()).default([]),
  ingredients: z.array(
    z.object({
      name: z.string(),
      quantity: z.number(),
      unit: z.string(),
      notes: z.string().optional(),
    })
  ),
  instructions: z.array(
    z.object({
      step: z.number(),
      text: z.string(),
      timer_minutes: z.number().optional(),
      tip: z.string().optional(),
    })
  ),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const recipe = createRecipeSchema.parse(body);

    const supabase = await createClient();

    // Check if user is authenticated
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data, error } = await supabase
      .from('recipes')
      .insert({
        ...recipe,
        created_by: user.id,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid recipe data', details: error.issues },
        { status: 400 }
      );
    }
    console.error('Create recipe API error:', error);
    return NextResponse.json(
      { error: 'Failed to create recipe' },
      { status: 500 }
    );
  }
}
