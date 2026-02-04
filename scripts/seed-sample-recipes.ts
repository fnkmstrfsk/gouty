/**
 * Quick Seed Script - Sample Recipes
 *
 * Seeds 5 sample recipes without using OpenAI (for quick testing)
 * Run: npx ts-node scripts/seed-sample-recipes.ts
 */

import { createClient } from '@supabase/supabase-js';

require('dotenv').config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const sampleRecipes = [
  {
    title: "Honey Garlic Salmon",
    description: "A sweet and savory salmon dish that comes together in just 25 minutes. The honey garlic glaze caramelizes beautifully, creating a restaurant-quality dinner the whole family will love.",
    image_url: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1200",
    base_servings: 4,
    prep_time_minutes: 10,
    cook_time_minutes: 15,
    difficulty: 2,
    skills_taught: ["pan-searing", "making pan sauce"],
    cuisine: "Asian-American",
    season: "any",
    ingredients: [
      { name: "salmon fillets", quantity: 1.5, unit: "lbs", notes: "skin-on or skinless" },
      { name: "honey", quantity: 4, unit: "tbsp" },
      { name: "soy sauce", quantity: 3, unit: "tbsp" },
      { name: "garlic cloves", quantity: 4, unit: "cloves", notes: "minced" },
      { name: "olive oil", quantity: 2, unit: "tbsp" },
      { name: "butter", quantity: 2, unit: "tbsp" },
      { name: "salt", quantity: 0.5, unit: "tsp" },
      { name: "black pepper", quantity: 0.25, unit: "tsp" },
      { name: "green onions", quantity: 2, unit: "stalks", notes: "for garnish" }
    ],
    instructions: [
      { step: 1, text: "Pat salmon fillets dry with paper towels and season both sides with salt and pepper.", tip: "Dry fish = better sear. Moisture is the enemy of browning!" },
      { step: 2, text: "Heat olive oil in a large skillet over medium-high heat until shimmering.", tip: "The oil should shimmer but not smoke" },
      { step: 3, text: "Place salmon skin-side up in the pan. Cook for 4 minutes without moving until golden brown." },
      { step: 4, text: "Flip salmon and cook for another 3 minutes." },
      { step: 5, text: "Reduce heat to medium-low. Add butter and garlic, cook until fragrant (about 30 seconds)." },
      { step: 6, text: "Add honey and soy sauce. Spoon the sauce over the salmon as it thickens, about 2 minutes." },
      { step: 7, text: "Serve immediately, garnished with green onions.", tip: "The sauce will continue to thicken as it cools" }
    ],
    nutrition: { calories: 380, protein_g: 35, carbs_g: 18, fat_g: 16 }
  },
  {
    title: "One-Pan Lemon Herb Chicken",
    description: "Juicy chicken thighs roasted with vegetables in one pan. The lemon and herbs infuse everything with bright, fresh flavor while the chicken skin gets perfectly crispy.",
    image_url: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=1200",
    base_servings: 4,
    prep_time_minutes: 15,
    cook_time_minutes: 35,
    difficulty: 1,
    skills_taught: ["roasting", "seasoning"],
    cuisine: "Mediterranean",
    season: "any",
    ingredients: [
      { name: "chicken thighs", quantity: 8, unit: "pieces", notes: "bone-in, skin-on" },
      { name: "baby potatoes", quantity: 1, unit: "lb", notes: "halved" },
      { name: "green beans", quantity: 0.5, unit: "lb", notes: "trimmed" },
      { name: "lemon", quantity: 1, unit: "whole", notes: "sliced" },
      { name: "olive oil", quantity: 3, unit: "tbsp" },
      { name: "garlic powder", quantity: 1, unit: "tsp" },
      { name: "dried oregano", quantity: 1, unit: "tsp" },
      { name: "dried thyme", quantity: 0.5, unit: "tsp" },
      { name: "salt", quantity: 1, unit: "tsp" },
      { name: "black pepper", quantity: 0.5, unit: "tsp" }
    ],
    instructions: [
      { step: 1, text: "Preheat oven to 425°F (220°C)." },
      { step: 2, text: "In a large bowl, toss potatoes with 1 tbsp olive oil, salt, and pepper. Spread on a sheet pan." },
      { step: 3, text: "Mix remaining oil with garlic powder, oregano, thyme, salt, and pepper. Rub all over chicken thighs.", tip: "Get the seasoning under the skin for extra flavor" },
      { step: 4, text: "Nestle chicken thighs among the potatoes, skin-side up. Add lemon slices." },
      { step: 5, text: "Roast for 25 minutes, then add green beans around the chicken." },
      { step: 6, text: "Continue roasting 10 more minutes until chicken reaches 165°F internal temperature.", tip: "Use a meat thermometer for perfect results every time" },
      { step: 7, text: "Let rest 5 minutes before serving." }
    ],
    nutrition: { calories: 420, protein_g: 38, carbs_g: 25, fat_g: 22 }
  },
  {
    title: "Classic Beef Tacos",
    description: "Better than takeout! Seasoned ground beef with all your favorite toppings. A Tuesday night staple that the whole family can customize to their liking.",
    image_url: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200",
    base_servings: 4,
    prep_time_minutes: 10,
    cook_time_minutes: 15,
    difficulty: 1,
    skills_taught: ["sautéing", "seasoning"],
    cuisine: "Mexican",
    season: "any",
    ingredients: [
      { name: "ground beef", quantity: 1, unit: "lb", notes: "85% lean" },
      { name: "small flour tortillas", quantity: 8, unit: "pieces" },
      { name: "chili powder", quantity: 1, unit: "tbsp" },
      { name: "cumin", quantity: 1, unit: "tsp" },
      { name: "garlic powder", quantity: 0.5, unit: "tsp" },
      { name: "onion powder", quantity: 0.5, unit: "tsp" },
      { name: "salt", quantity: 0.5, unit: "tsp" },
      { name: "water", quantity: 0.25, unit: "cup" },
      { name: "shredded lettuce", quantity: 2, unit: "cups" },
      { name: "shredded cheddar cheese", quantity: 1, unit: "cup" },
      { name: "diced tomatoes", quantity: 1, unit: "cup" },
      { name: "sour cream", quantity: 0.5, unit: "cup" }
    ],
    instructions: [
      { step: 1, text: "Brown the ground beef in a large skillet over medium-high heat, breaking it up with a spoon.", tip: "Don't stir too often - let it get some color" },
      { step: 2, text: "Drain excess fat if needed." },
      { step: 3, text: "Add chili powder, cumin, garlic powder, onion powder, and salt. Stir to coat the meat." },
      { step: 4, text: "Add water and simmer for 5 minutes until most liquid is absorbed." },
      { step: 5, text: "Warm tortillas in a dry skillet or microwave.", tip: "Wrap in a damp paper towel and microwave 30 seconds" },
      { step: 6, text: "Set up a taco bar with meat and all toppings. Let everyone build their own!" }
    ],
    nutrition: { calories: 385, protein_g: 28, carbs_g: 30, fat_g: 18 }
  },
  {
    title: "Creamy Tomato Basil Pasta",
    description: "A luscious, creamy tomato sauce that coats every strand of pasta. Fresh basil and parmesan elevate this simple dish into something special.",
    image_url: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200",
    base_servings: 4,
    prep_time_minutes: 10,
    cook_time_minutes: 20,
    difficulty: 2,
    skills_taught: ["simmering", "emulsifying"],
    cuisine: "Italian",
    season: "any",
    ingredients: [
      { name: "penne pasta", quantity: 1, unit: "lb" },
      { name: "crushed tomatoes", quantity: 28, unit: "oz", notes: "one can" },
      { name: "heavy cream", quantity: 0.5, unit: "cup" },
      { name: "garlic cloves", quantity: 3, unit: "cloves", notes: "minced" },
      { name: "olive oil", quantity: 2, unit: "tbsp" },
      { name: "fresh basil", quantity: 0.25, unit: "cup", notes: "chopped" },
      { name: "parmesan cheese", quantity: 0.5, unit: "cup", notes: "grated" },
      { name: "salt", quantity: 1, unit: "tsp" },
      { name: "red pepper flakes", quantity: 0.25, unit: "tsp", notes: "optional" },
      { name: "sugar", quantity: 0.5, unit: "tsp", notes: "to balance acidity" }
    ],
    instructions: [
      { step: 1, text: "Bring a large pot of salted water to boil. Cook pasta according to package directions. Reserve 1 cup pasta water before draining.", tip: "Pasta water is liquid gold - the starch helps sauces cling" },
      { step: 2, text: "While pasta cooks, heat olive oil in a large skillet over medium heat. Add garlic and cook 30 seconds until fragrant." },
      { step: 3, text: "Add crushed tomatoes, salt, sugar, and red pepper flakes. Simmer for 10 minutes." },
      { step: 4, text: "Reduce heat to low. Stir in heavy cream and half the basil.", tip: "Low heat prevents the cream from curdling" },
      { step: 5, text: "Add drained pasta to the sauce. Toss to coat, adding pasta water if needed to loosen." },
      { step: 6, text: "Remove from heat. Stir in parmesan cheese and remaining basil. Serve immediately." }
    ],
    nutrition: { calories: 520, protein_g: 18, carbs_g: 68, fat_g: 20 }
  },
  {
    title: "Teriyaki Chicken Stir-Fry",
    description: "A quick and healthy weeknight dinner loaded with colorful vegetables and tender chicken in a homemade teriyaki sauce that beats any takeout.",
    image_url: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1200",
    base_servings: 4,
    prep_time_minutes: 15,
    cook_time_minutes: 15,
    difficulty: 2,
    skills_taught: ["stir-frying", "knife skills"],
    cuisine: "Japanese",
    season: "any",
    ingredients: [
      { name: "chicken breast", quantity: 1.5, unit: "lbs", notes: "cut into 1-inch pieces" },
      { name: "broccoli florets", quantity: 2, unit: "cups" },
      { name: "bell pepper", quantity: 1, unit: "large", notes: "sliced" },
      { name: "snap peas", quantity: 1, unit: "cup" },
      { name: "soy sauce", quantity: 0.25, unit: "cup" },
      { name: "honey", quantity: 3, unit: "tbsp" },
      { name: "rice vinegar", quantity: 1, unit: "tbsp" },
      { name: "sesame oil", quantity: 1, unit: "tbsp" },
      { name: "vegetable oil", quantity: 2, unit: "tbsp" },
      { name: "garlic", quantity: 2, unit: "cloves", notes: "minced" },
      { name: "ginger", quantity: 1, unit: "tsp", notes: "minced" },
      { name: "cornstarch", quantity: 1, unit: "tbsp" },
      { name: "cooked rice", quantity: 4, unit: "cups", notes: "for serving" }
    ],
    instructions: [
      { step: 1, text: "Mix soy sauce, honey, rice vinegar, sesame oil, and cornstarch in a small bowl. Set aside.", tip: "This is your teriyaki sauce - taste and adjust sweetness" },
      { step: 2, text: "Heat vegetable oil in a wok or large skillet over high heat until smoking.", tip: "High heat is key for stir-frying - don't be shy!" },
      { step: 3, text: "Add chicken in a single layer. Cook without stirring for 2 minutes, then stir-fry until cooked through, about 4 more minutes. Remove to a plate." },
      { step: 4, text: "Add broccoli and bell pepper to the wok. Stir-fry for 2 minutes." },
      { step: 5, text: "Add snap peas, garlic, and ginger. Stir-fry 1 minute more." },
      { step: 6, text: "Return chicken to wok. Pour in sauce and toss until everything is coated and sauce thickens, about 1 minute." },
      { step: 7, text: "Serve immediately over rice." }
    ],
    nutrition: { calories: 445, protein_g: 42, carbs_g: 38, fat_g: 14 }
  }
];

async function seedRecipes() {
  console.log('🌱 Seeding sample recipes...\n');

  const recipeIds: string[] = [];

  for (const recipe of sampleRecipes) {
    const { data, error } = await supabase
      .from('recipes')
      .insert(recipe)
      .select('id')
      .single();

    if (error) {
      console.error(`❌ Failed to insert ${recipe.title}:`, error.message);
      continue;
    }

    recipeIds.push(data.id);
    console.log(`✅ ${recipe.title} (${data.id})`);
  }

  // Create calendar entries for the next 5 days
  console.log('\n📅 Creating calendar schedule...');
  const today = new Date();

  for (let i = 0; i < recipeIds.length; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);

    const { error } = await supabase
      .from('calendar')
      .upsert({
        date: date.toISOString().split('T')[0],
        recipe_id: recipeIds[i],
      }, { onConflict: 'date' });

    if (error) {
      console.error(`❌ Failed to schedule ${date.toISOString().split('T')[0]}:`, error.message);
    } else {
      console.log(`✅ Scheduled ${date.toISOString().split('T')[0]}`);
    }
  }

  console.log('\n✨ Sample recipes seeded successfully!');
}

seedRecipes().catch(console.error);
