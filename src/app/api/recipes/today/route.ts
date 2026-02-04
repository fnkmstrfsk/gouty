import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { format } from 'date-fns';

// Sample recipe for fallback
const sampleRecipe = {
  id: 'sample-1',
  title: 'Honey Garlic Salmon',
  description: 'A sweet and savory salmon dish that comes together in just 25 minutes.',
  image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1200',
  prep_time_minutes: 10,
  cook_time_minutes: 15,
  base_servings: 4,
  difficulty: 2,
  skills_taught: ['pan-searing', 'making pan sauce'],
  cuisine: 'Asian-American',
  ingredients: [
    { name: 'salmon fillets', quantity: 1.5, unit: 'lbs' },
    { name: 'honey', quantity: 4, unit: 'tbsp' },
    { name: 'soy sauce', quantity: 3, unit: 'tbsp' },
    { name: 'garlic cloves', quantity: 4, unit: 'cloves', notes: 'minced' },
  ],
  instructions: [
    { step: 1, text: 'Pat salmon dry and season with salt and pepper.' },
    { step: 2, text: 'Heat oil in a pan over medium-high heat.' },
    { step: 3, text: 'Cook salmon 4 minutes per side.' },
    { step: 4, text: 'Add butter, garlic, honey, and soy sauce.' },
    { step: 5, text: 'Spoon sauce over salmon and serve.' },
  ],
  nutrition: { calories: 380, protein_g: 35, carbs_g: 18, fat_g: 16 },
};

export async function GET() {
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
      return NextResponse.json(sampleRecipe);
    }

    return NextResponse.json(data.recipe);
  } catch (error) {
    console.error('Error fetching today recipe:', error);
    return NextResponse.json(sampleRecipe);
  }
}
