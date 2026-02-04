'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Crown, Check, Loader2, Bell, Moon, Globe, LogOut } from 'lucide-react';

interface UserSettings {
  notifications_enabled: boolean;
  dark_mode: boolean;
  language: string;
  dietary_restrictions: string[];
}

interface Subscription {
  status: 'active' | 'canceled' | 'past_due' | null;
  plan: 'free' | 'premium';
  current_period_end?: string;
}

const premiumFeatures = [
  'See all future recipes (not just 3 days)',
  'Unlimited AI Chef conversations',
  'Personalized meal planning',
  'Advanced skill tracking',
  'Export grocery lists',
  'Priority support',
];

const dietaryOptions = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Dairy-Free',
  'Nut-Free',
  'Low-Carb',
  'Keto',
  'Halal',
  'Kosher',
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    notifications_enabled: true,
    dark_mode: false,
    language: 'en',
    dietary_restrictions: [],
  });
  const [subscription, setSubscription] = useState<Subscription>({
    status: null,
    plan: 'free',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const response = await fetch('/api/user/settings');
        if (response.ok) {
          const data = await response.json();
          if (data.settings) {
            setSettings(data.settings);
          }
          if (data.subscription) {
            setSubscription(data.subscription);
          }
        }
      } catch (error) {
        console.error('Failed to fetch settings:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSettings();
  }, []);

  const handleToggle = async (key: keyof UserSettings) => {
    const newValue = !settings[key];
    setSettings((prev) => ({ ...prev, [key]: newValue }));

    // Save to backend
    setIsSaving(true);
    try {
      await fetch('/api/user/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [key]: newValue }),
      });
    } catch (error) {
      console.error('Failed to save setting:', error);
      // Revert on error
      setSettings((prev) => ({ ...prev, [key]: !newValue }));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDietaryToggle = async (restriction: string) => {
    const newRestrictions = settings.dietary_restrictions.includes(restriction)
      ? settings.dietary_restrictions.filter((r) => r !== restriction)
      : [...settings.dietary_restrictions, restriction];

    setSettings((prev) => ({ ...prev, dietary_restrictions: newRestrictions }));

    setIsSaving(true);
    try {
      await fetch('/api/user/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dietary_restrictions: newRestrictions }),
      });
    } catch (error) {
      console.error('Failed to save dietary restrictions:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubscribe = async () => {
    setIsCheckoutLoading(true);
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error('No checkout URL returned');
      }
    } catch (error) {
      console.error('Checkout error:', error);
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  const handleManageSubscription = async () => {
    setIsCheckoutLoading(true);
    try {
      const response = await fetch('/api/stripe/portal', {
        method: 'POST',
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Portal error:', error);
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </main>
    );
  }

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b">
        <div className="container flex items-center h-14 px-4">
          <Link href="/profile" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-lg font-semibold ml-4">Settings</h1>
          {isSaving && (
            <Loader2 className="h-4 w-4 animate-spin ml-auto text-muted-foreground" />
          )}
        </div>
      </header>

      <div className="container px-4 py-6 space-y-8">
        {/* Subscription Section */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Subscription</h2>
          <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950 rounded-xl border border-amber-200 dark:border-amber-800">
            <div className="flex items-center gap-2 mb-4">
              <Crown className="h-6 w-6 text-amber-500" />
              <span className="font-semibold text-lg">
                {subscription.plan === 'premium' ? 'Premium Member' : 'Free Plan'}
              </span>
            </div>

            {subscription.plan === 'premium' ? (
              <>
                <p className="text-sm text-muted-foreground mb-4">
                  Your premium subscription is {subscription.status}.
                  {subscription.current_period_end && (
                    <> Renews on {new Date(subscription.current_period_end).toLocaleDateString()}.</>
                  )}
                </p>
                <button
                  onClick={handleManageSubscription}
                  disabled={isCheckoutLoading}
                  className="w-full py-2 border rounded-lg text-sm font-medium hover:bg-background disabled:opacity-50"
                >
                  {isCheckoutLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin mx-auto" />
                  ) : (
                    'Manage Subscription'
                  )}
                </button>
              </>
            ) : (
              <>
                <ul className="space-y-2 mb-6">
                  {premiumFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={handleSubscribe}
                  disabled={isCheckoutLoading}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {isCheckoutLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                  ) : (
                    'Upgrade to Premium - $9.99/month'
                  )}
                </button>
              </>
            )}
          </div>
        </section>

        {/* Preferences Section */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Preferences</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-xl">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Notifications</p>
                  <p className="text-sm text-muted-foreground">Daily recipe reminders</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('notifications_enabled')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.notifications_enabled ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.notifications_enabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-xl">
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">Use dark theme</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('dark_mode')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.dark_mode ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.dark_mode ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="p-4 bg-muted rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <p className="font-medium">Language</p>
              </div>
              <select
                value={settings.language}
                onChange={(e) => setSettings((prev) => ({ ...prev, language: e.target.value }))}
                className="w-full p-2 bg-background border rounded-lg text-sm"
              >
                <option value="en">English</option>
                <option value="es">Espa&ntilde;ol</option>
                <option value="fr">Fran&ccedil;ais</option>
                <option value="de">Deutsch</option>
                <option value="ja">Japanese</option>
              </select>
            </div>
          </div>
        </section>

        {/* Dietary Restrictions Section */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Dietary Restrictions</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Select your dietary preferences to personalize recipe recommendations.
          </p>
          <div className="flex flex-wrap gap-2">
            {dietaryOptions.map((option) => (
              <button
                key={option}
                onClick={() => handleDietaryToggle(option)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  settings.dietary_restrictions.includes(option)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </section>

        {/* Sign Out */}
        <section>
          <button className="w-full flex items-center justify-center gap-2 p-4 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded-xl">
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </section>
      </div>
    </main>
  );
}
