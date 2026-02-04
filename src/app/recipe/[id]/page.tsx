import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Share2, Heart, ChefHat, MessageCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { getRecipeById } from '@/data/sample-recipes';
import { RecipePageClient } from '@/components/RecipePageClient';

async function getRecipe(id: string) {
  // Check sample recipes first
  const sampleRecipe = getRecipeById(id);
  if (sampleRecipe) {
    return sampleRecipe;
  }

  // Skip Supabase if not configured
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}


export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = await getRecipe(id);

  if (!recipe) {
    notFound();
  }

  const totalTime = (recipe.prep_time_minutes || 0) + (recipe.cook_time_minutes || 0);
  const servings = recipe.base_servings || 4;
  const ingredients = recipe.ingredients || [];
  const skillsTaught = recipe.skills_taught || [];

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container flex items-center justify-between h-14 px-4">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-muted rounded-full">
              <Heart className="h-5 w-5" />
            </button>
            <button className="p-2 hover:bg-muted rounded-full">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative aspect-[16/10] bg-muted">
        {recipe.image_url ? (
          <Image
            src={recipe.image_url}
            alt={recipe.title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <ChefHat className="h-16 w-16 text-muted-foreground/50" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="container px-4 py-6 space-y-6">
        {/* Title & Meta */}
        <div>
          <h1 className="text-2xl font-bold">{recipe.title}</h1>
          <p className="text-muted-foreground mt-1">{recipe.cuisine} • {totalTime} min</p>
          {skillsTaught.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {skillsTaught.map((skill: string) => (
                <span key={skill} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Client-side Interactive Components */}
        <RecipePageClient
          recipeId={id}
          recipeName={recipe.title}
          baseServings={servings}
          ingredients={ingredients}
          skillsTaught={skillsTaught}
        />

        {/* Instructions */}
        <section>
          <h2 className="text-lg font-semibold mb-3">Instructions</h2>
          <ol className="space-y-4">
            {recipe.instructions?.map((inst: { step: number; text: string; tip?: string }) => (
              <li key={inst.step} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                  {inst.step}
                </div>
                <div className="flex-1 pt-1">
                  <p>{inst.text}</p>
                  {inst.tip && (
                    <p className="mt-2 p-3 bg-primary/10 rounded-lg text-sm border border-primary/20">
                      💡 <span className="font-medium">Tip:</span> {inst.tip}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Nutrition */}
        {recipe.nutrition && (
          <section>
            <h2 className="text-lg font-semibold mb-3">Nutrition (per serving)</h2>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-lg font-semibold">{recipe.nutrition.calories}</p>
                <p className="text-xs text-muted-foreground">Calories</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-lg font-semibold">{recipe.nutrition.protein || recipe.nutrition.protein_g}g</p>
                <p className="text-xs text-muted-foreground">Protein</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-lg font-semibold">{recipe.nutrition.carbs || recipe.nutrition.carbs_g}g</p>
                <p className="text-xs text-muted-foreground">Carbs</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-lg font-semibold">{recipe.nutrition.fat || recipe.nutrition.fat_g}g</p>
                <p className="text-xs text-muted-foreground">Fat</p>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Floating Chat Button */}
      <Link
        href="/chef"
        className="fixed bottom-24 right-4 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90"
      >
        <MessageCircle className="h-6 w-6" />
      </Link>
    </main>
  );
}
