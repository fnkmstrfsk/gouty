/**
 * Gouty Database Types
 * Auto-generated TypeScript types for Supabase tables
 */

// ============================================================================
// ENUMS
// ============================================================================

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';
export type SubscriptionTier = 'free' | 'premium';
export type Season = 'any' | 'spring' | 'summer' | 'fall' | 'winter';
export type ChatRole = 'user' | 'assistant';

// ============================================================================
// JSON TYPES
// ============================================================================

export interface DietaryPreferences {
  vegetarian?: boolean;
  vegan?: boolean;
  glutenFree?: boolean;
  dairyFree?: boolean;
  nutFree?: boolean;
  lowSodium?: boolean;
  lowCarb?: boolean;
  allergies?: string[];
  dislikes?: string[];
}

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  notes?: string;
  optional?: boolean;
}

export interface InstructionStep {
  step: number;
  text: string;
  duration_minutes?: number;
  tip?: string;
}

export interface NutritionInfo {
  calories?: number;
  protein_g?: number;
  carbs_g?: number;
  fat_g?: number;
  fiber_g?: number;
  sodium_mg?: number;
}

// ============================================================================
// TABLE TYPES
// ============================================================================

export interface User {
  id: string;
  name: string | null;
  skill_level: SkillLevel;
  dietary_preferences: DietaryPreferences;
  household_size: number;
  subscription_tier: SubscriptionTier;
  subscription_expires_at: string | null;
  stripe_customer_id: string | null;
  streak_count: number;
  streak_last_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  base_servings: number;
  prep_time_minutes: number | null;
  cook_time_minutes: number | null;
  difficulty: number | null;
  skills_taught: string[];
  cuisine: string | null;
  season: Season | null;
  ingredients: Ingredient[];
  instructions: InstructionStep[];
  nutrition: NutritionInfo | null;
  created_at: string;
}

export interface Calendar {
  id: string;
  date: string;
  recipe_id: string;
}

export interface UserCompletion {
  id: string;
  user_id: string;
  recipe_id: string;
  completed_at: string;
  rating: number | null;
  notes: string | null;
}

export interface UserSkill {
  id: string;
  user_id: string;
  skill_name: string;
  times_practiced: number;
  unlocked_at: string;
}

export interface ChatHistory {
  id: string;
  user_id: string;
  session_id: string;
  role: ChatRole;
  message: string;
  recipe_context_id: string | null;
  created_at: string;
}

// ============================================================================
// INSERT TYPES (for creating new records)
// ============================================================================

export interface UserInsert {
  id: string;
  name?: string | null;
  skill_level?: SkillLevel;
  dietary_preferences?: DietaryPreferences;
  household_size?: number;
  subscription_tier?: SubscriptionTier;
  subscription_expires_at?: string | null;
  stripe_customer_id?: string | null;
  streak_count?: number;
  streak_last_date?: string | null;
}

export interface RecipeInsert {
  id?: string;
  title: string;
  description?: string | null;
  image_url?: string | null;
  base_servings?: number;
  prep_time_minutes?: number | null;
  cook_time_minutes?: number | null;
  difficulty?: number | null;
  skills_taught?: string[];
  cuisine?: string | null;
  season?: Season | null;
  ingredients: Ingredient[];
  instructions: InstructionStep[];
  nutrition?: NutritionInfo | null;
}

export interface CalendarInsert {
  id?: string;
  date: string;
  recipe_id: string;
}

export interface UserCompletionInsert {
  id?: string;
  user_id: string;
  recipe_id: string;
  completed_at?: string;
  rating?: number | null;
  notes?: string | null;
}

export interface UserSkillInsert {
  id?: string;
  user_id: string;
  skill_name: string;
  times_practiced?: number;
  unlocked_at?: string;
}

export interface ChatHistoryInsert {
  id?: string;
  user_id: string;
  session_id: string;
  role: ChatRole;
  message: string;
  recipe_context_id?: string | null;
}

// ============================================================================
// UPDATE TYPES (for updating existing records)
// ============================================================================

export interface UserUpdate {
  name?: string | null;
  skill_level?: SkillLevel;
  dietary_preferences?: DietaryPreferences;
  household_size?: number;
  subscription_tier?: SubscriptionTier;
  subscription_expires_at?: string | null;
  stripe_customer_id?: string | null;
  streak_count?: number;
  streak_last_date?: string | null;
}

export interface RecipeUpdate {
  title?: string;
  description?: string | null;
  image_url?: string | null;
  base_servings?: number;
  prep_time_minutes?: number | null;
  cook_time_minutes?: number | null;
  difficulty?: number | null;
  skills_taught?: string[];
  cuisine?: string | null;
  season?: Season | null;
  ingredients?: Ingredient[];
  instructions?: InstructionStep[];
  nutrition?: NutritionInfo | null;
}

export interface CalendarUpdate {
  date?: string;
  recipe_id?: string;
}

export interface UserCompletionUpdate {
  rating?: number | null;
  notes?: string | null;
}

export interface UserSkillUpdate {
  times_practiced?: number;
}

// ============================================================================
// JOINED/EXTENDED TYPES
// ============================================================================

export interface CalendarWithRecipe extends Calendar {
  recipe: Recipe;
}

export interface UserCompletionWithRecipe extends UserCompletion {
  recipe: Recipe;
}

export interface ChatHistoryWithRecipe extends ChatHistory {
  recipe: Recipe | null;
}

// ============================================================================
// SUPABASE DATABASE TYPE
// ============================================================================

export interface Database {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: UserInsert;
        Update: UserUpdate;
      };
      recipes: {
        Row: Recipe;
        Insert: RecipeInsert;
        Update: RecipeUpdate;
      };
      calendar: {
        Row: Calendar;
        Insert: CalendarInsert;
        Update: CalendarUpdate;
      };
      user_completions: {
        Row: UserCompletion;
        Insert: UserCompletionInsert;
        Update: UserCompletionUpdate;
      };
      user_skills: {
        Row: UserSkill;
        Insert: UserSkillInsert;
        Update: UserSkillUpdate;
      };
      chat_history: {
        Row: ChatHistory;
        Insert: ChatHistoryInsert;
        Update: never; // Chat history should not be updated
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      skill_level: SkillLevel;
      subscription_tier: SubscriptionTier;
      season: Season;
      chat_role: ChatRole;
    };
  };
}

// ============================================================================
// SUPABASE CLIENT HELPER TYPE
// ============================================================================

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];

export type InsertTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];

export type UpdateTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];
