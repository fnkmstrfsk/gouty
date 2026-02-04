// User types
export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  dietary_preferences: DietaryPreferences;
  subscription_tier: SubscriptionTier;
  created_at: string;
  updated_at: string;
}

export type SubscriptionTier = 'free' | 'premium' | 'family';

export interface DietaryPreferences {
  allergies: string[];
  dislikes: string[];
  cuisinePreferences: string[];
  dietaryRestrictions: string[];
  servingSize: number;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
}

// Recipe types
export interface Recipe {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  prep_time: number; // minutes
  cook_time: number; // minutes
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  cuisine: string;
  tags: string[];
  ingredients: Ingredient[];
  instructions: Instruction[];
  nutrition: NutritionInfo | null;
  source: RecipeSource;
  created_at: string;
  updated_at: string;
}

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  notes?: string;
  optional?: boolean;
}

export interface Instruction {
  step: number;
  text: string;
  timer?: number; // minutes
  tip?: string;
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

export type RecipeSource =
  | { type: 'ai_generated'; model: string }
  | { type: 'user_submitted'; user_id: string }
  | { type: 'curated'; source: string };

// Calendar types
export interface CalendarEntry {
  id: string;
  user_id: string;
  recipe_id: string;
  date: string; // ISO date string YYYY-MM-DD
  meal_type: MealType;
  servings: number;
  completed: boolean;
  notes: string | null;
  recipe?: Recipe;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

// Chat types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  metadata?: ChatMessageMetadata;
}

export interface ChatMessageMetadata {
  recipeId?: string;
  action?: 'recipe_suggestion' | 'substitution' | 'technique' | 'general';
}

export interface ChatSession {
  id: string;
  user_id: string;
  messages: ChatMessage[];
  context: ChatContext;
  created_at: string;
  updated_at: string;
}

export interface ChatContext {
  currentRecipeId?: string;
  currentStep?: number;
  preferences?: Partial<DietaryPreferences>;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Store types
export interface AppState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export interface RecipeState {
  recipes: Recipe[];
  currentRecipe: Recipe | null;
  todayRecipe: Recipe | null;
  isLoading: boolean;
  error: string | null;
}

export interface CalendarState {
  entries: CalendarEntry[];
  selectedDate: string;
  isLoading: boolean;
  error: string | null;
}

export interface ChatState {
  messages: ChatMessage[];
  isStreaming: boolean;
  error: string | null;
}
