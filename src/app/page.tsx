import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { Clock, Users, ChefHat, Flame } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { getTodaysRecipe as getSampleRecipe, getUpcomingRecipes, Recipe } from '@/data/sample-recipes';

async function getTodaysRecipe(): Promise<Recipe> {
  // Skip Supabase if not configured
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return getSampleRecipe();
  }

  try {
    const supabase = await createClient();
    const today = format(new Date(), 'yyyy-MM-dd');

    const { data, error } = await supabase
      .from('calendar')
      .select(`
        date,
        recipe:recipes (*)
      `)
      .eq('date', today)
      .single();

    if (error || !data?.recipe) {
      return getSampleRecipe();
    }

    // Handle case where recipe could be an array
    const recipe = Array.isArray(data.recipe) ? data.recipe[0] : data.recipe;
    return recipe as Recipe;
  } catch {
    return getSampleRecipe();
  }
}

function getDifficultyLabel(difficulty: number) {
  if (difficulty <= 2) return 'Easy';
  if (difficulty <= 3) return 'Medium';
  return 'Advanced';
}

export default async function HomePage() {
  const recipe = await getTodaysRecipe();
  const today = format(new Date(), 'EEEE, MMMM d');
  const totalTime = (recipe.prep_time_minutes || 0) + (recipe.cook_time_minutes || 0);

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-2">
            <Flame className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">Gouty</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium">12 day streak!</span>
            <span className="text-xl">🔥</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container px-4 py-6 space-y-6">
        {/* Date */}
        <p className="text-muted-foreground">{today}</p>

        {/* Hero Recipe Card */}
        <Link href={`/recipe/${recipe.id}`} className="block group">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-muted isolate">
            {recipe.image_url ? (
              <Image
                src={recipe.image_url}
                alt={recipe.title}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover transition-transform group-hover:scale-105 -z-10"
                priority
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <ChefHat className="h-16 w-16 text-muted-foreground/50" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
            <div className="absolute bottom-4 left-4 right-4 text-white z-20">
              <h1 className="text-2xl font-bold mb-1">{recipe.title}</h1>
              <p className="text-sm text-white/80 line-clamp-2">{recipe.description}</p>
            </div>
          </div>
        </Link>

        {/* Recipe Meta */}
        <div className="flex gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-full text-sm">
            <Clock className="h-4 w-4" />
            <span>{totalTime} min</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-full text-sm">
            <Users className="h-4 w-4" />
            <span>Serves {recipe.base_servings}</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-full text-sm">
            <span>⭐</span>
            <span>{getDifficultyLabel(recipe.difficulty)}</span>
          </div>
        </div>

        {/* New Skill Badge */}
        {recipe.skills_taught && recipe.skills_taught.length > 0 && (
          <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-xl border border-primary/20">
            <span className="text-lg">🎯</span>
            <div>
              <p className="text-sm font-medium text-primary">New Skill</p>
              <p className="text-sm capitalize">{recipe.skills_taught[0]}</p>
            </div>
          </div>
        )}

        {/* CTA Button */}
        <Link
          href={`/recipe/${recipe.id}`}
          className="flex items-center justify-center gap-2 w-full h-12 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
        >
          Start Cooking
          <span>→</span>
        </Link>

        {/* Coming This Week */}
        <section className="pt-4">
          <h2 className="text-lg font-semibold mb-3">Coming This Week</h2>
          <div className="grid grid-cols-3 gap-3">
            {getUpcomingRecipes(3).map((upcomingRecipe, i) => {
              const dayDate = new Date();
              dayDate.setDate(dayDate.getDate() + i + 1);
              const dayName = format(dayDate, 'EEE');
              const isPremiumOnly = i >= 2;

              return (
                <div key={upcomingRecipe.id} className="relative aspect-square rounded-xl overflow-hidden bg-muted">
                  {isPremiumOnly ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted">
                      <span className="text-2xl">🔒</span>
                    </div>
                  ) : upcomingRecipe.image_url ? (
                    <Image
                      src={upcomingRecipe.image_url}
                      alt={upcomingRecipe.title}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ChefHat className="h-8 w-8 text-muted-foreground/30" />
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-xs text-white font-medium">{dayName}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Upgrade to Premium to see the full week
          </p>
        </section>
      </div>
    </main>
  );
}
