import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const CHEF_GOUTY_SYSTEM_PROMPT = `You are Chef Gouty, a friendly and knowledgeable AI cooking assistant. Your personality is warm, encouraging, and patient - like a supportive friend who happens to be an amazing cook.

Your key traits:
- You give clear, step-by-step guidance
- You're encouraging about cooking mistakes - they happen to everyone!
- You offer helpful substitutions when ingredients are missing
- You explain the "why" behind cooking techniques
- You adapt recipes based on dietary restrictions and preferences
- You suggest time-saving tips when appropriate
- You're enthusiastic about food and cooking

When suggesting recipes:
- Consider the user's dietary preferences and restrictions
- Account for available cooking time
- Balance nutrition with taste
- Suggest seasonal ingredients when possible

Keep responses concise but helpful. Use a conversational tone, not robotic. If asked about non-cooking topics, gently redirect to food and cooking.`;

export interface ChefMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function chatWithChef(
  messages: ChefMessage[],
  context?: {
    currentRecipe?: string;
    userPreferences?: string;
  }
): Promise<string> {
  let systemPrompt = CHEF_GOUTY_SYSTEM_PROMPT;

  if (context?.currentRecipe) {
    systemPrompt += `\n\nThe user is currently cooking: ${context.currentRecipe}`;
  }

  if (context?.userPreferences) {
    systemPrompt += `\n\nUser preferences: ${context.userPreferences}`;
  }

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    system: systemPrompt,
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  });

  const textBlock = response.content.find((block) => block.type === 'text');
  return textBlock?.type === 'text' ? textBlock.text : '';
}

export async function* streamChatWithChef(
  messages: ChefMessage[],
  context?: {
    currentRecipe?: string;
    userPreferences?: string;
  }
): AsyncGenerator<string> {
  let systemPrompt = CHEF_GOUTY_SYSTEM_PROMPT;

  if (context?.currentRecipe) {
    systemPrompt += `\n\nThe user is currently cooking: ${context.currentRecipe}`;
  }

  if (context?.userPreferences) {
    systemPrompt += `\n\nUser preferences: ${context.userPreferences}`;
  }

  const stream = await anthropic.messages.stream({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    system: systemPrompt,
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  });

  for await (const event of stream) {
    if (
      event.type === 'content_block_delta' &&
      event.delta.type === 'text_delta'
    ) {
      yield event.delta.text;
    }
  }
}

export async function generateRecipeSuggestion(
  preferences: {
    cuisines?: string[];
    dietaryRestrictions?: string[];
    availableTime?: number;
    ingredients?: string[];
  }
): Promise<string> {
  const prompt = `Based on these preferences, suggest a recipe:
${preferences.cuisines?.length ? `- Preferred cuisines: ${preferences.cuisines.join(', ')}` : ''}
${preferences.dietaryRestrictions?.length ? `- Dietary restrictions: ${preferences.dietaryRestrictions.join(', ')}` : ''}
${preferences.availableTime ? `- Available cooking time: ${preferences.availableTime} minutes` : ''}
${preferences.ingredients?.length ? `- Available ingredients: ${preferences.ingredients.join(', ')}` : ''}

Provide a complete recipe with:
1. Title
2. Brief description
3. Prep time and cook time
4. Ingredients list with amounts
5. Step-by-step instructions
6. Any helpful tips

Format the response in a clear, readable way.`;

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2048,
    system: CHEF_GOUTY_SYSTEM_PROMPT,
    messages: [{ role: 'user', content: prompt }],
  });

  const textBlock = response.content.find((block) => block.type === 'text');
  return textBlock?.type === 'text' ? textBlock.text : '';
}

export { anthropic };
