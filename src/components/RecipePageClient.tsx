'use client';

import { useState } from 'react';
import { ServingAdjuster } from './ServingAdjuster';
import { ShoppingList } from './ShoppingList';
import { RecipeCompletion } from './RecipeCompletion';

interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  notes?: string;
}

interface RecipePageClientProps {
  recipeId: string;
  recipeName: string;
  baseServings: number;
  ingredients: Ingredient[];
  skillsTaught?: string[];
}

export function RecipePageClient({
  recipeId,
  recipeName,
  baseServings,
  ingredients,
  skillsTaught,
}: RecipePageClientProps) {
  const [scaledIngredients, setScaledIngredients] = useState(ingredients);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleServingsChange = (_servings: number, newIngredients: Ingredient[]) => {
    setScaledIngredients(newIngredients);
  };

  const handleComplete = () => {
    setIsCompleted(true);
  };

  return (
    <>
      {/* Serving Adjuster */}
      <ServingAdjuster
        baseServings={baseServings}
        ingredients={ingredients}
        onServingsChange={handleServingsChange}
      />

      {/* Ingredients */}
      <section>
        <h2 className="text-lg font-semibold mb-3">Ingredients</h2>
        <ul className="space-y-2">
          {scaledIngredients.map((ing, i) => (
            <li key={i} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-5 h-5 mt-0.5 border-2 rounded flex-shrink-0" />
              <div>
                <span className="font-medium">
                  {ing.quantity} {ing.unit}
                </span>
                <span className="ml-1">{ing.name}</span>
                {ing.notes && <span className="text-muted-foreground ml-1">({ing.notes})</span>}
              </div>
            </li>
          ))}
        </ul>
        <ShoppingList ingredients={scaledIngredients} recipeName={recipeName} />
      </section>

      {/* Mark Complete - positioned at the bottom */}
      <RecipeCompletion
        recipeId={recipeId}
        recipeName={recipeName}
        skillsTaught={skillsTaught || []}
        onComplete={handleComplete}
      />

      {isCompleted && (
        <div className="text-center py-4 text-green-600 font-medium">
          Great job! You&apos;ve completed this recipe!
        </div>
      )}
    </>
  );
}
