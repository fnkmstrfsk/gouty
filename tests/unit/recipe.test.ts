import { describe, it, expect } from 'vitest';

// Recipe scaling utility
function scaleIngredient(quantity: number, baseServings: number, targetServings: number): number {
  return (quantity / baseServings) * targetServings;
}

// Difficulty label utility
function getDifficultyLabel(difficulty: number): string {
  if (difficulty <= 2) return 'Easy';
  if (difficulty <= 3) return 'Medium';
  return 'Advanced';
}

// Total time calculation
function getTotalTime(prepTime: number, cookTime: number): number {
  return prepTime + cookTime;
}

describe('Recipe Utilities', () => {
  describe('scaleIngredient', () => {
    it('should scale ingredient quantity correctly', () => {
      expect(scaleIngredient(2, 4, 8)).toBe(4);
      expect(scaleIngredient(1, 4, 2)).toBe(0.5);
      expect(scaleIngredient(3, 4, 4)).toBe(3);
    });

    it('should handle zero target servings', () => {
      expect(scaleIngredient(2, 4, 0)).toBe(0);
    });

    it('should scale fractional quantities', () => {
      expect(scaleIngredient(0.5, 4, 8)).toBe(1);
      expect(scaleIngredient(1.5, 4, 8)).toBe(3);
    });
  });

  describe('getDifficultyLabel', () => {
    it('should return Easy for difficulty 1-2', () => {
      expect(getDifficultyLabel(1)).toBe('Easy');
      expect(getDifficultyLabel(2)).toBe('Easy');
    });

    it('should return Medium for difficulty 3', () => {
      expect(getDifficultyLabel(3)).toBe('Medium');
    });

    it('should return Advanced for difficulty 4-5', () => {
      expect(getDifficultyLabel(4)).toBe('Advanced');
      expect(getDifficultyLabel(5)).toBe('Advanced');
    });
  });

  describe('getTotalTime', () => {
    it('should calculate total time correctly', () => {
      expect(getTotalTime(10, 15)).toBe(25);
      expect(getTotalTime(0, 30)).toBe(30);
      expect(getTotalTime(15, 0)).toBe(15);
    });
  });
});

describe('Recipe Data Validation', () => {
  const sampleRecipe = {
    id: 'sample-1',
    title: 'Honey Garlic Salmon',
    description: 'A sweet and savory salmon dish',
    prep_time_minutes: 10,
    cook_time_minutes: 15,
    base_servings: 4,
    difficulty: 2,
    skills_taught: ['pan-searing', 'making pan sauce'],
    cuisine: 'Asian-American',
    ingredients: [
      { name: 'salmon fillets', quantity: 1.5, unit: 'lbs' },
      { name: 'honey', quantity: 4, unit: 'tbsp' },
    ],
    instructions: [
      { step: 1, text: 'Pat salmon dry' },
      { step: 2, text: 'Heat oil in pan' },
    ],
  };

  it('should have required recipe fields', () => {
    expect(sampleRecipe.id).toBeDefined();
    expect(sampleRecipe.title).toBeDefined();
    expect(sampleRecipe.ingredients).toBeDefined();
    expect(sampleRecipe.instructions).toBeDefined();
  });

  it('should have valid time values', () => {
    expect(sampleRecipe.prep_time_minutes).toBeGreaterThanOrEqual(0);
    expect(sampleRecipe.cook_time_minutes).toBeGreaterThanOrEqual(0);
  });

  it('should have valid difficulty range', () => {
    expect(sampleRecipe.difficulty).toBeGreaterThanOrEqual(1);
    expect(sampleRecipe.difficulty).toBeLessThanOrEqual(5);
  });

  it('should have at least one ingredient', () => {
    expect(sampleRecipe.ingredients.length).toBeGreaterThan(0);
  });

  it('should have at least one instruction', () => {
    expect(sampleRecipe.instructions.length).toBeGreaterThan(0);
  });

  it('should have sequential instruction steps', () => {
    const steps = sampleRecipe.instructions.map((i) => i.step);
    for (let i = 0; i < steps.length; i++) {
      expect(steps[i]).toBe(i + 1);
    }
  });
});
