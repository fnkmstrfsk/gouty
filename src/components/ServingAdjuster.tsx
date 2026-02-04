'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  notes?: string;
}

interface ServingAdjusterProps {
  baseServings: number;
  ingredients: Ingredient[];
  onServingsChange?: (servings: number, scaledIngredients: Ingredient[]) => void;
}

export function ServingAdjuster({ baseServings, ingredients, onServingsChange }: ServingAdjusterProps) {
  const [servings, setServings] = useState(baseServings);

  const scaleIngredient = (ingredient: Ingredient, targetServings: number): Ingredient => {
    const scaleFactor = targetServings / baseServings;
    return {
      ...ingredient,
      quantity: Math.round(ingredient.quantity * scaleFactor * 100) / 100,
    };
  };

  const handleServingsChange = (newServings: number) => {
    if (newServings < 1 || newServings > 20) return;
    setServings(newServings);
    const scaled = ingredients.map((ing) => scaleIngredient(ing, newServings));
    onServingsChange?.(newServings, scaled);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-muted rounded-xl">
      <span className="font-medium">Servings</span>
      <div className="flex items-center gap-4">
        <button
          onClick={() => handleServingsChange(servings - 1)}
          disabled={servings <= 1}
          className="w-10 h-10 flex items-center justify-center bg-background rounded-full border hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="text-xl font-semibold w-8 text-center">{servings}</span>
        <button
          onClick={() => handleServingsChange(servings + 1)}
          disabled={servings >= 20}
          className="w-10 h-10 flex items-center justify-center bg-background rounded-full border hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
