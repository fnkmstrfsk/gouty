import { NextRequest, NextResponse } from 'next/server';
import { chatWithChef, type ChefMessage } from '@/lib/claude';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, recipeContext, userPreferences } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      );
    }

    // Convert to ChefMessage format
    const chefMessages: ChefMessage[] = messages.map((m: { role: string; content: string }) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    }));

    const response = await chatWithChef(chefMessages, {
      currentRecipe: recipeContext,
      userPreferences: userPreferences,
    });

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to get response from Chef Gouty' },
      { status: 500 }
    );
  }
}
