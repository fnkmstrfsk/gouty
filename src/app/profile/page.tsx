'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Settings, ChefHat, Award, CreditCard, LogOut, Loader2 } from 'lucide-react';
import { StreakDisplay } from '@/components/StreakDisplay';

interface UserProfile {
  name: string;
  email: string;
  subscription_plan: 'free' | 'premium';
  subscription_status: string | null;
  subscription_period_end: string | null;
  streak_count: number;
  recipes_completed: number;
  skills: { name: string; times_practiced: number }[];
  dietary_restrictions: string[];
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch('/api/user/profile');
        if (response.ok) {
          const data = await response.json();
          setUser(data);
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProfile();
  }, []);

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/signout', { method: 'POST' });
      window.location.href = '/';
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  // Show placeholder for unauthenticated users
  if (!user) {
    return (
      <main className="min-h-screen pb-20">
        <header className="sticky top-0 z-40 bg-background border-b">
          <div className="container flex items-center justify-between h-14 px-4">
            <h1 className="text-lg font-semibold">Profile</h1>
          </div>
        </header>

        <div className="container px-4 py-6">
          <div className="text-center py-12">
            <ChefHat className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">Sign in to track your progress</h2>
            <p className="text-muted-foreground mb-6">
              Create an account to save your cooking streaks, skills, and preferences.
            </p>
            <Link
              href="/auth/login"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Calculate max skill level for progress bars
  const maxPracticed = Math.max(...user.skills.map((s) => s.times_practiced), 10);

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b">
        <div className="container flex items-center justify-between h-14 px-4">
          <h1 className="text-lg font-semibold">Profile</h1>
          <Link href="/settings" className="p-2 hover:bg-muted rounded-full">
            <Settings className="h-5 w-5" />
          </Link>
        </div>
      </header>

      <div className="container px-4 py-6 space-y-6">
        {/* User Info Card */}
        <div className="p-4 bg-muted rounded-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <ChefHat className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">{user.name || 'Home Chef'}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex items-center gap-2 p-3 bg-background rounded-lg">
              <StreakDisplay streak={user.streak_count} showMotivation={false} />
            </div>
            <div className="flex items-center gap-2 p-3 bg-background rounded-lg">
              <Award className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xl font-bold">{user.recipes_completed}</p>
                <p className="text-xs text-muted-foreground">Recipes Made</p>
              </div>
            </div>
          </div>

          {/* Streak Motivation */}
          {user.streak_count > 0 && (
            <div className="mt-4 pt-4 border-t">
              <StreakDisplay streak={user.streak_count} showMotivation={true} />
            </div>
          )}
        </div>

        {/* Skills */}
        <section>
          <h3 className="text-lg font-semibold mb-3">Your Cooking Skills</h3>
          {user.skills.length > 0 ? (
            <div className="space-y-3">
              {user.skills.slice(0, 5).map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{skill.name}</span>
                    <span className="text-muted-foreground">{skill.times_practiced}x practiced</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${(skill.times_practiced / maxPracticed) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 bg-muted rounded-xl text-center">
              <p className="text-muted-foreground">Complete recipes to build your skills!</p>
            </div>
          )}

          {user.skills.length > 0 && (
            <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm">
                <span className="font-medium text-primary">Keep going!</span> Practice more recipes to level up.
              </p>
            </div>
          )}
        </section>

        {/* Dietary Restrictions */}
        {user.dietary_restrictions && user.dietary_restrictions.length > 0 && (
          <section>
            <h3 className="text-lg font-semibold mb-3">Dietary Preferences</h3>
            <div className="flex flex-wrap gap-2">
              {user.dietary_restrictions.map((restriction) => (
                <span
                  key={restriction}
                  className="px-3 py-1 bg-muted rounded-full text-sm"
                >
                  {restriction}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Subscription */}
        <section>
          <h3 className="text-lg font-semibold mb-3">Subscription</h3>
          <div
            className={`p-4 rounded-xl border ${
              user.subscription_plan === 'premium'
                ? 'bg-gradient-to-r from-primary/20 to-primary/5 border-primary/20'
                : 'bg-muted border-transparent'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className={`h-5 w-5 ${user.subscription_plan === 'premium' ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className={`font-semibold ${user.subscription_plan === 'premium' ? 'text-primary' : ''}`}>
                {user.subscription_plan === 'premium' ? 'Premium Member' : 'Free Plan'}
              </span>
            </div>

            {user.subscription_plan === 'premium' ? (
              <>
                <p className="text-sm text-muted-foreground mb-3">
                  {user.subscription_period_end && (
                    <>Renews: {new Date(user.subscription_period_end).toLocaleDateString()}</>
                  )}
                </p>
                <ul className="text-sm space-y-1 mb-4">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">&#10003;</span>
                    Full calendar access
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">&#10003;</span>
                    Unlimited Chef Gouty chat
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">&#10003;</span>
                    Skill tracking & progression
                  </li>
                </ul>
              </>
            ) : (
              <p className="text-sm text-muted-foreground mb-4">
                Upgrade to unlock full calendar access and unlimited features.
              </p>
            )}

            <Link
              href="/settings"
              className={`block w-full py-2 text-center rounded-lg text-sm font-medium ${
                user.subscription_plan === 'premium'
                  ? 'border border-primary/30 hover:bg-primary/10'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }`}
            >
              {user.subscription_plan === 'premium' ? 'Manage Subscription' : 'Upgrade to Premium'}
            </Link>
          </div>
        </section>

        {/* Sign Out */}
        <button
          onClick={handleSignOut}
          className="w-full flex items-center justify-center gap-2 py-3 text-destructive hover:bg-destructive/10 rounded-lg"
        >
          <LogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </main>
  );
}
