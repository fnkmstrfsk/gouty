/**
 * Recipe Generation Script for Gouty
 *
 * Generates 30 family-friendly recipes using GPT-4 and DALL-E 3
 * Run: npx ts-node scripts/generate-recipes.ts
 */

import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

// Load environment variables
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface Recipe {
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
  ingredients: Ingredient[];
  instructions: Instruction[];
  nutrition: Nutrition;
}

interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  notes?: string;
}

interface Instruction {
  step: number;
  text: string;
  tip?: string;
}

interface Nutrition {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
}

// Recipe themes to ensure variety
const recipeThemes = [
  { cuisine: 'Italian', type: 'pasta' },
  { cuisine: 'Mexican', type: 'tacos' },
  { cuisine: 'Asian', type: 'stir-fry' },
  { cuisine: 'American', type: 'comfort food' },
  { cuisine: 'Mediterranean', type: 'healthy' },
  { cuisine: 'Indian', type: 'curry' },
  { cuisine: 'Japanese', type: 'simple' },
  { cuisine: 'Southern', type: 'home cooking' },
  { cuisine: 'French', type: 'bistro' },
  { cuisine: 'Greek', type: 'fresh' },
];

const skillsPool = [
  'sautéing', 'roasting', 'grilling', 'braising', 'pan-searing',
  'making pan sauce', 'knife skills', 'seasoning', 'marinating',
  'baking', 'broiling', 'simmering', 'reducing', 'deglazing',
  'emulsifying', 'blanching', 'caramelizing', 'tempering'
];

async function generateRecipe(theme: { cuisine: string; type: string }, index: number): Promise<Recipe> {
  console.log(`Generating recipe ${index + 1}: ${theme.cuisine} ${theme.type}...`);

  const prompt = `Generate a family-friendly dinner recipe as valid JSON. The recipe should be ${theme.cuisine} cuisine, specifically a ${theme.type} dish.

Requirements:
- Under 45 minutes total cook time
- Uses common pantry ingredients (nothing too exotic)
- Kid-friendly flavors (not too spicy)
- Teaches 1-2 cooking skills for beginners
- Serves 4 people as base

Return ONLY valid JSON in this exact format:
{
  "title": "Recipe Name",
  "description": "2-3 sentence appetizing description that makes you want to cook this",
  "base_servings": 4,
  "prep_time_minutes": 15,
  "cook_time_minutes": 25,
  "difficulty": 2,
  "skills_taught": ["skill1", "skill2"],
  "cuisine": "${theme.cuisine}",
  "season": "any",
  "ingredients": [
    {"name": "ingredient name", "quantity": 1.5, "unit": "lbs", "notes": "optional prep note"}
  ],
  "instructions": [
    {"step": 1, "text": "Clear instruction text", "tip": "Optional helpful tip for beginners"}
  ],
  "nutrition": {
    "calories": 450,
    "protein_g": 30,
    "carbs_g": 35,
    "fat_g": 18
  }
}

Make the recipe delicious, practical, and educational!`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'You are a professional chef creating recipes for a family cooking app. Return only valid JSON, no markdown.',
      },
      { role: 'user', content: prompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.8,
  });

  const recipeData = JSON.parse(response.choices[0].message.content || '{}');

  // Generate image
  console.log(`  Generating image for ${recipeData.title}...`);
  const imageUrl = await generateRecipeImage(recipeData.title, recipeData.description);

  return {
    ...recipeData,
    image_url: imageUrl,
  };
}

async function generateRecipeImage(title: string, description: string): Promise<string> {
  try {
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: `Professional food photography of "${title}". ${description}.
        Style: Overhead shot, natural window lighting, rustic wooden table or marble surface,
        garnished beautifully, steam rising, vibrant colors, high-end restaurant presentation,
        shallow depth of field, appetizing and inviting. No text or watermarks.`,
      n: 1,
      size: '1792x1024',
      quality: 'hd',
    });

    return response.data?.[0]?.url || '';
  } catch (error) {
    console.error('  Image generation failed, using placeholder');
    return `https://placehold.co/1792x1024/FF6B35/white?text=${encodeURIComponent(title)}`;
  }
}

async function uploadImageToSupabase(imageUrl: string, recipeId: string): Promise<string> {
  try {
    // Download image
    const response = await fetch(imageUrl);
    const buffer = await response.arrayBuffer();

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('recipe-images')
      .upload(`${recipeId}.jpg`, buffer, {
        contentType: 'image/jpeg',
        upsert: true,
      });

    if (error) throw error;

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('recipe-images')
      .getPublicUrl(`${recipeId}.jpg`);

    return urlData.publicUrl;
  } catch (error) {
    console.error('  Failed to upload image, using original URL');
    return imageUrl;
  }
}

async function saveRecipeToDatabase(recipe: Recipe): Promise<string> {
  const { data, error } = await supabase
    .from('recipes')
    .insert({
      title: recipe.title,
      description: recipe.description,
      image_url: recipe.image_url,
      base_servings: recipe.base_servings,
      prep_time_minutes: recipe.prep_time_minutes,
      cook_time_minutes: recipe.cook_time_minutes,
      difficulty: recipe.difficulty,
      skills_taught: recipe.skills_taught,
      cuisine: recipe.cuisine,
      season: recipe.season,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
      nutrition: recipe.nutrition,
    })
    .select('id')
    .single();

  if (error) {
    console.error('Database error:', error);
    throw error;
  }

  return data.id;
}

async function createCalendarSchedule(recipeIds: string[]): Promise<void> {
  const today = new Date();
  const calendarEntries = recipeIds.map((recipeId, index) => {
    const date = new Date(today);
    date.setDate(date.getDate() + index);
    return {
      date: date.toISOString().split('T')[0],
      recipe_id: recipeId,
    };
  });

  const { error } = await supabase
    .from('calendar')
    .upsert(calendarEntries, { onConflict: 'date' });

  if (error) {
    console.error('Calendar error:', error);
    throw error;
  }
}

async function main() {
  console.log('🍳 Gouty Recipe Generator');
  console.log('========================\n');

  const recipes: Recipe[] = [];
  const recipeIds: string[] = [];

  // Generate 30 recipes (3 of each theme)
  for (let i = 0; i < 30; i++) {
    const theme = recipeThemes[i % recipeThemes.length];

    try {
      const recipe = await generateRecipe(theme, i);
      recipes.push(recipe);

      // Save to database
      const recipeId = await saveRecipeToDatabase(recipe);
      recipeIds.push(recipeId);

      console.log(`  ✓ Saved: ${recipe.title} (${recipeId})\n`);

      // Rate limiting - wait between API calls
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`  ✗ Failed to generate recipe ${i + 1}:`, error);
    }
  }

  // Create calendar schedule
  console.log('\n📅 Creating calendar schedule...');
  await createCalendarSchedule(recipeIds);
  console.log('  ✓ Calendar created for next 30 days\n');

  // Save recipes to JSON for backup
  const outputPath = path.join(__dirname, '../data/recipes.json');
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(recipes, null, 2));
  console.log(`📁 Backup saved to ${outputPath}`);

  console.log('\n✅ Recipe generation complete!');
  console.log(`   Generated: ${recipes.length} recipes`);
  console.log(`   Scheduled: ${recipeIds.length} days`);
}

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}

export { generateRecipe, generateRecipeImage, saveRecipeToDatabase };
