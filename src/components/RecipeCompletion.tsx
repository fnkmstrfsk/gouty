'use client';

import { useState } from 'react';
import { Check, Star, Loader2 } from 'lucide-react';

interface RecipeCompletionProps {
  recipeId: string;
  recipeName: string;
  skillsTaught: string[];
  onComplete?: () => void;
}

export function RecipeCompletion({ recipeId, recipeName, skillsTaught, onComplete }: RecipeCompletionProps) {
  const [isCompleting, setIsCompleting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [rating, setRating] = useState(0);
  const [showRating, setShowRating] = useState(false);

  const handleComplete = async () => {
    if (isCompleted) return;

    setShowRating(true);
  };

  const submitCompletion = async (selectedRating: number) => {
    setIsCompleting(true);
    setRating(selectedRating);

    try {
      const response = await fetch('/api/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipe_id: recipeId,
          rating: selectedRating,
          skills_learned: skillsTaught,
        }),
      });

      if (response.ok) {
        setIsCompleted(true);
        setShowRating(false);
        onComplete?.();
      }
    } catch (error) {
      console.error('Failed to mark as complete:', error);
    } finally {
      setIsCompleting(false);
    }
  };

  if (isCompleted) {
    return (
      <div className="w-full py-3 bg-green-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2">
        <Check className="h-5 w-5" />
        Recipe Completed! +{skillsTaught.length} skills
      </div>
    );
  }

  if (showRating) {
    return (
      <div className="w-full p-4 bg-muted rounded-xl">
        <p className="text-center font-medium mb-3">How was {recipeName}?</p>
        <div className="flex justify-center gap-2 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => submitCompletion(star)}
              disabled={isCompleting}
              className="p-2 hover:scale-110 transition-transform"
            >
              <Star
                className={`h-8 w-8 ${
                  star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                }`}
              />
            </button>
          ))}
        </div>
        {isCompleting && (
          <div className="flex justify-center">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        )}
        <button
          onClick={() => setShowRating(false)}
          className="w-full text-sm text-muted-foreground hover:text-foreground"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleComplete}
      className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary/90"
    >
      <Check className="h-5 w-5" />
      I Made This Today
    </button>
  );
}
