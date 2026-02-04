// Sample recipes for local development (when Supabase is not configured)

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image_url: string;
  base_servings: number;
  prep_time_minutes: number;
  cook_time_minutes: number;
  difficulty: number;
  skills_taught: string[];
  cuisine: string;
  season: string;
  ingredients: { name: string; quantity: number; unit: string; notes?: string }[];
  instructions: { step: number; text: string; tip?: string }[];
  nutrition: { calories: number; protein: number; carbs: number; fat: number };
}

export const sampleRecipes: Recipe[] = [
  {
    id: 'sample-1',
    title: 'Honey Garlic Salmon',
    description: 'A quick and delicious pan-seared salmon with a sweet and savory glaze that the whole family will love.',
    image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800',
    base_servings: 4,
    prep_time_minutes: 10,
    cook_time_minutes: 15,
    difficulty: 2,
    skills_taught: ['pan-searing', 'making pan sauce', 'testing fish doneness'],
    cuisine: 'Asian-American',
    season: 'any',
    ingredients: [
      { name: 'salmon fillets', quantity: 1.5, unit: 'lbs' },
      { name: 'honey', quantity: 4, unit: 'tbsp' },
      { name: 'soy sauce', quantity: 3, unit: 'tbsp' },
      { name: 'garlic cloves, minced', quantity: 4, unit: 'cloves' },
      { name: 'olive oil', quantity: 2, unit: 'tbsp' },
      { name: 'butter', quantity: 2, unit: 'tbsp' },
      { name: 'green onions', quantity: 2, unit: 'stalks' },
    ],
    instructions: [
      { step: 1, text: 'Pat salmon fillets dry with paper towels and season with salt and pepper.' },
      { step: 2, text: 'Mix honey, soy sauce, and minced garlic in a small bowl.' },
      { step: 3, text: 'Heat olive oil in a large skillet over medium-high heat.', tip: 'The oil should shimmer but not smoke.' },
      { step: 4, text: 'Place salmon skin-side up and cook for 4 minutes until golden.' },
      { step: 5, text: 'Flip salmon and add butter and honey-garlic mixture to the pan.' },
      { step: 6, text: 'Cook 4-5 more minutes, spooning sauce over the salmon.' },
      { step: 7, text: 'Garnish with sliced green onions and serve immediately.' },
    ],
    nutrition: { calories: 380, protein: 34, carbs: 18, fat: 19 },
  },
  {
    id: 'sample-2',
    title: 'Classic Spaghetti Carbonara',
    description: 'Authentic Italian pasta with a creamy egg and cheese sauce, crispy pancetta, and fresh black pepper.',
    image_url: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
    base_servings: 4,
    prep_time_minutes: 10,
    cook_time_minutes: 20,
    difficulty: 3,
    skills_taught: ['pasta cooking', 'emulsifying sauces', 'tempering eggs'],
    cuisine: 'Italian',
    season: 'any',
    ingredients: [
      { name: 'spaghetti', quantity: 1, unit: 'lb' },
      { name: 'pancetta or bacon', quantity: 8, unit: 'oz' },
      { name: 'eggs', quantity: 4, unit: 'large' },
      { name: 'Parmesan cheese, grated', quantity: 1, unit: 'cup' },
      { name: 'Pecorino Romano, grated', quantity: 0.5, unit: 'cup' },
      { name: 'black pepper', quantity: 2, unit: 'tsp' },
      { name: 'garlic cloves', quantity: 2, unit: 'cloves' },
    ],
    instructions: [
      { step: 1, text: 'Bring a large pot of salted water to boil. Cook spaghetti until al dente.' },
      { step: 2, text: 'While pasta cooks, cut pancetta into small cubes and cook in a large pan until crispy.' },
      { step: 3, text: 'Add minced garlic to pancetta and cook 30 seconds. Remove from heat.' },
      { step: 4, text: 'Whisk eggs, cheeses, and pepper together in a bowl.', tip: 'This mixture must be added off heat to prevent scrambling.' },
      { step: 5, text: 'Reserve 1 cup pasta water, then drain spaghetti.' },
      { step: 6, text: 'Add hot pasta to the pancetta pan (off heat) and toss quickly.' },
      { step: 7, text: 'Pour egg mixture over pasta and toss vigorously, adding pasta water as needed for creaminess.' },
      { step: 8, text: 'Serve immediately with extra cheese and pepper.' },
    ],
    nutrition: { calories: 620, protein: 28, carbs: 65, fat: 28 },
  },
  {
    id: 'sample-3',
    title: 'Sheet Pan Chicken Fajitas',
    description: 'Easy weeknight fajitas with juicy chicken, colorful peppers, and warm spices - all cooked on one pan!',
    image_url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800',
    base_servings: 6,
    prep_time_minutes: 15,
    cook_time_minutes: 25,
    difficulty: 1,
    skills_taught: ['sheet pan cooking', 'slicing techniques', 'spice blending'],
    cuisine: 'Mexican',
    season: 'any',
    ingredients: [
      { name: 'chicken breasts', quantity: 1.5, unit: 'lbs' },
      { name: 'bell peppers (mixed colors)', quantity: 3, unit: 'large' },
      { name: 'onion', quantity: 1, unit: 'large' },
      { name: 'olive oil', quantity: 3, unit: 'tbsp' },
      { name: 'chili powder', quantity: 2, unit: 'tbsp' },
      { name: 'cumin', quantity: 1, unit: 'tbsp' },
      { name: 'paprika', quantity: 1, unit: 'tsp' },
      { name: 'lime', quantity: 2, unit: 'whole' },
      { name: 'flour tortillas', quantity: 12, unit: 'small' },
    ],
    instructions: [
      { step: 1, text: 'Preheat oven to 400°F (200°C). Line a large sheet pan with foil.' },
      { step: 2, text: 'Slice chicken into strips. Cut peppers and onion into similar-sized strips.' },
      { step: 3, text: 'Mix chili powder, cumin, paprika, salt, and pepper in a small bowl.' },
      { step: 4, text: 'Toss chicken and vegetables with olive oil and spice mixture.' },
      { step: 5, text: 'Spread evenly on sheet pan. Bake 20-25 minutes until chicken is cooked through.' },
      { step: 6, text: 'Squeeze fresh lime juice over everything.' },
      { step: 7, text: 'Serve in warm tortillas with your favorite toppings.' },
    ],
    nutrition: { calories: 340, protein: 32, carbs: 28, fat: 12 },
  },
  {
    id: 'sample-4',
    title: 'Teriyaki Chicken Rice Bowls',
    description: "Glossy teriyaki chicken over fluffy rice with steamed broccoli - a family favorite that's better than takeout.",
    image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
    base_servings: 4,
    prep_time_minutes: 15,
    cook_time_minutes: 20,
    difficulty: 2,
    skills_taught: ['making teriyaki sauce', 'rice cooking', 'chicken thigh preparation'],
    cuisine: 'Japanese',
    season: 'any',
    ingredients: [
      { name: 'chicken thighs, boneless', quantity: 1.5, unit: 'lbs' },
      { name: 'soy sauce', quantity: 0.5, unit: 'cup' },
      { name: 'mirin', quantity: 0.25, unit: 'cup' },
      { name: 'brown sugar', quantity: 3, unit: 'tbsp' },
      { name: 'rice vinegar', quantity: 2, unit: 'tbsp' },
      { name: 'garlic, minced', quantity: 2, unit: 'cloves' },
      { name: 'ginger, grated', quantity: 1, unit: 'tbsp' },
      { name: 'jasmine rice', quantity: 2, unit: 'cups' },
      { name: 'broccoli florets', quantity: 4, unit: 'cups' },
      { name: 'sesame seeds', quantity: 1, unit: 'tbsp' },
    ],
    instructions: [
      { step: 1, text: 'Cook rice according to package directions.' },
      { step: 2, text: 'Mix soy sauce, mirin, brown sugar, rice vinegar, garlic, and ginger for the teriyaki sauce.' },
      { step: 3, text: 'Cut chicken thighs into bite-sized pieces.' },
      { step: 4, text: 'Cook chicken in a hot skillet until browned and cooked through, about 6-7 minutes.' },
      { step: 5, text: 'Pour teriyaki sauce over chicken and simmer until thickened, about 3-4 minutes.' },
      { step: 6, text: 'Steam broccoli until tender-crisp, about 4 minutes.' },
      { step: 7, text: 'Serve chicken over rice with broccoli. Sprinkle with sesame seeds.' },
    ],
    nutrition: { calories: 520, protein: 38, carbs: 58, fat: 14 },
  },
  {
    id: 'sample-5',
    title: 'Mediterranean Quinoa Salad',
    description: 'A refreshing and protein-packed salad with quinoa, cucumbers, tomatoes, feta, and a lemon herb dressing.',
    image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
    base_servings: 6,
    prep_time_minutes: 20,
    cook_time_minutes: 15,
    difficulty: 1,
    skills_taught: ['cooking quinoa', 'making vinaigrette', 'salad composition'],
    cuisine: 'Mediterranean',
    season: 'summer',
    ingredients: [
      { name: 'quinoa', quantity: 1.5, unit: 'cups' },
      { name: 'cucumber, diced', quantity: 1, unit: 'large' },
      { name: 'cherry tomatoes, halved', quantity: 2, unit: 'cups' },
      { name: 'red onion, diced', quantity: 0.5, unit: 'small' },
      { name: 'kalamata olives', quantity: 0.5, unit: 'cup' },
      { name: 'feta cheese, crumbled', quantity: 1, unit: 'cup' },
      { name: 'fresh parsley, chopped', quantity: 0.5, unit: 'cup' },
      { name: 'lemon juice', quantity: 3, unit: 'tbsp' },
      { name: 'olive oil', quantity: 0.25, unit: 'cup' },
      { name: 'dried oregano', quantity: 1, unit: 'tsp' },
    ],
    instructions: [
      { step: 1, text: 'Rinse quinoa well. Cook in 3 cups water until fluffy, about 15 minutes. Let cool.' },
      { step: 2, text: 'Dice cucumber, halve tomatoes, and dice red onion.' },
      { step: 3, text: 'Whisk together lemon juice, olive oil, oregano, salt, and pepper for dressing.' },
      { step: 4, text: 'Combine cooled quinoa with vegetables, olives, and parsley in a large bowl.' },
      { step: 5, text: 'Pour dressing over salad and toss well.' },
      { step: 6, text: 'Top with crumbled feta cheese.' },
      { step: 7, text: 'Serve immediately or refrigerate for up to 3 days.' },
    ],
    nutrition: { calories: 320, protein: 12, carbs: 32, fat: 17 },
  },
  {
    id: 'sample-6',
    title: 'Creamy Tomato Basil Soup',
    description: 'A comforting bowl of velvety tomato soup with fresh basil - perfect with a grilled cheese sandwich.',
    image_url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800',
    base_servings: 6,
    prep_time_minutes: 10,
    cook_time_minutes: 30,
    difficulty: 1,
    skills_taught: ['soup making', 'using immersion blender', 'balancing flavors'],
    cuisine: 'American',
    season: 'fall',
    ingredients: [
      { name: 'canned whole tomatoes', quantity: 28, unit: 'oz' },
      { name: 'onion, diced', quantity: 1, unit: 'medium' },
      { name: 'garlic cloves', quantity: 3, unit: 'cloves' },
      { name: 'chicken or vegetable broth', quantity: 2, unit: 'cups' },
      { name: 'heavy cream', quantity: 0.5, unit: 'cup' },
      { name: 'fresh basil leaves', quantity: 0.5, unit: 'cup' },
      { name: 'butter', quantity: 3, unit: 'tbsp' },
      { name: 'sugar', quantity: 1, unit: 'tsp' },
    ],
    instructions: [
      { step: 1, text: 'Melt butter in a large pot over medium heat. Sauté onion until soft, about 5 minutes.' },
      { step: 2, text: 'Add garlic and cook 1 minute until fragrant.' },
      { step: 3, text: 'Add tomatoes (with juice), broth, and sugar. Bring to a simmer.' },
      { step: 4, text: 'Cook for 20 minutes, stirring occasionally.' },
      { step: 5, text: 'Add basil leaves and blend until smooth using an immersion blender.', tip: 'Or carefully transfer to a regular blender in batches.' },
      { step: 6, text: 'Stir in heavy cream and season with salt and pepper.' },
      { step: 7, text: 'Serve hot, garnished with fresh basil and a drizzle of cream.' },
    ],
    nutrition: { calories: 180, protein: 4, carbs: 14, fat: 13 },
  },
  {
    id: 'sample-7',
    title: 'Thai Green Curry',
    description: 'Aromatic coconut curry with chicken, vegetables, and Thai basil - creamy, spicy, and satisfying.',
    image_url: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800',
    base_servings: 4,
    prep_time_minutes: 15,
    cook_time_minutes: 25,
    difficulty: 2,
    skills_taught: ['curry making', 'coconut milk handling', 'balancing Thai flavors'],
    cuisine: 'Thai',
    season: 'any',
    ingredients: [
      { name: 'chicken breast', quantity: 1, unit: 'lb' },
      { name: 'green curry paste', quantity: 3, unit: 'tbsp' },
      { name: 'coconut milk', quantity: 14, unit: 'oz' },
      { name: 'bamboo shoots', quantity: 1, unit: 'cup' },
      { name: 'bell pepper, sliced', quantity: 1, unit: 'large' },
      { name: 'Thai basil leaves', quantity: 1, unit: 'cup' },
      { name: 'fish sauce', quantity: 2, unit: 'tbsp' },
      { name: 'brown sugar', quantity: 1, unit: 'tbsp' },
      { name: 'jasmine rice', quantity: 2, unit: 'cups' },
    ],
    instructions: [
      { step: 1, text: 'Cook jasmine rice according to package directions.' },
      { step: 2, text: 'Slice chicken into thin strips.' },
      { step: 3, text: 'Heat a tablespoon of the thick coconut cream from the top of the can in a wok.' },
      { step: 4, text: 'Fry curry paste for 2 minutes until fragrant.' },
      { step: 5, text: 'Add chicken and cook until no longer pink, about 5 minutes.' },
      { step: 6, text: 'Pour in remaining coconut milk, bamboo shoots, and bell pepper. Simmer 10 minutes.' },
      { step: 7, text: 'Season with fish sauce and sugar. Adjust to taste.' },
      { step: 8, text: 'Remove from heat, stir in Thai basil, and serve over rice.' },
    ],
    nutrition: { calories: 480, protein: 32, carbs: 42, fat: 22 },
  },
];

// Get today's recipe (cycles through samples)
export function getTodaysRecipe(): Recipe {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return sampleRecipes[dayOfYear % sampleRecipes.length];
}

// Get upcoming recipes for the week
export function getUpcomingRecipes(count: number = 7): Recipe[] {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const recipes: Recipe[] = [];
  for (let i = 1; i <= count; i++) {
    recipes.push(sampleRecipes[(dayOfYear + i) % sampleRecipes.length]);
  }
  return recipes;
}

// Get recipe by ID
export function getRecipeById(id: string): Recipe | undefined {
  return sampleRecipes.find(r => r.id === id);
}
