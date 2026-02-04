import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Image generation for recipes
export async function generateRecipeImage(
  recipeTitle: string,
  recipeDescription: string
): Promise<string | null> {
  try {
    const prompt = `A beautiful, appetizing food photography shot of ${recipeTitle}. ${recipeDescription}. Professional food photography, natural lighting, clean plating, shallow depth of field, high-end restaurant style presentation.`;

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt,
      n: 1,
      size: '1024x1024',
      quality: 'standard',
    });

    return response.data?.[0]?.url ?? null;
  } catch (error) {
    console.error('Error generating recipe image:', error);
    return null;
  }
}

// Speech-to-text for voice commands
export async function transcribeAudio(audioBlob: Blob): Promise<string> {
  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('model', 'whisper-1');
  formData.append('language', 'en');

  const response = await openai.audio.transcriptions.create({
    file: audioBlob as unknown as File,
    model: 'whisper-1',
    language: 'en',
  });

  return response.text;
}

// Text-to-speech for Chef Gouty responses
export async function generateSpeech(
  text: string,
  voice: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer' = 'nova'
): Promise<ArrayBuffer> {
  const response = await openai.audio.speech.create({
    model: 'tts-1',
    voice,
    input: text,
  });

  return response.arrayBuffer();
}

// Embeddings for recipe search
export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
  });

  return response.data[0].embedding;
}

export { openai };
