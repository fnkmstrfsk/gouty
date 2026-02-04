'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { format, addDays, startOfWeek, isSameDay, isToday, parseISO } from 'date-fns';
import { ChevronLeft, ChevronRight, Lock, Check, ChefHat, Loader2 } from 'lucide-react';

interface CalendarEntry {
  id: string;
  date: string;
  recipe: {
    id: string;
    title: string;
    image_url?: string;
  };
  completed: boolean;
}

interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarData, setCalendarData] = useState<CalendarEntry[]>([]);
  const [weeklyIngredients, setWeeklyIngredients] = useState<Ingredient[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const weekStart = startOfWeek(currentDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  useEffect(() => {
    async function fetchCalendarData() {
      setIsLoading(true);
      try {
        const start = startOfWeek(currentDate);
        const startDate = format(start, 'yyyy-MM-dd');
        const endDate = format(addDays(start, 6), 'yyyy-MM-dd');

        const response = await fetch(`/api/calendar?start=${startDate}&end=${endDate}`);
        if (response.ok) {
          const data = await response.json();
          setCalendarData(data.entries || []);
          setWeeklyIngredients(data.ingredients || []);
        }
      } catch (error) {
        console.error('Failed to fetch calendar data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchCalendarData();
  }, [currentDate]);

  const selectedEntry = calendarData.find((entry) =>
    isSameDay(parseISO(entry.date), selectedDate)
  );

  const isPremiumDay = (date: Date) => {
    const daysFromToday = Math.ceil((date.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysFromToday > 2;
  };

  const getEntryForDate = (date: Date) => {
    return calendarData.find((entry) => isSameDay(parseISO(entry.date), date));
  };

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b">
        <div className="container flex items-center justify-between h-14 px-4">
          <h1 className="text-lg font-semibold">Recipe Calendar</h1>
          <span className="text-sm text-muted-foreground">
            {format(currentDate, 'MMMM yyyy')}
          </span>
        </div>
      </header>

      <div className="container px-4 py-4 space-y-6">
        {/* Week Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentDate(addDays(currentDate, -7))}
            className="p-2 hover:bg-muted rounded-full"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="font-medium">
            {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d')}
          </span>
          <button
            onClick={() => setCurrentDate(addDays(currentDate, 7))}
            className="p-2 hover:bg-muted rounded-full"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Week Grid */}
        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((day) => {
            const entry = getEntryForDate(day);
            const isPremium = isPremiumDay(day);
            const isSelected = isSameDay(day, selectedDate);
            const today = isToday(day);

            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                  isSelected
                    ? 'bg-primary text-primary-foreground'
                    : today
                    ? 'bg-primary/10'
                    : 'hover:bg-muted'
                }`}
              >
                <span className="text-xs text-muted-foreground mb-1">
                  {format(day, 'EEE')}
                </span>
                <span className={`text-lg font-semibold ${isSelected ? '' : ''}`}>
                  {format(day, 'd')}
                </span>
                <div className="mt-1 h-5 flex items-center">
                  {entry?.completed ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : isPremium ? (
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  ) : entry ? (
                    <div className="w-2 h-2 bg-primary rounded-full" />
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Check className="h-3 w-3 text-green-500" />
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <span>Scheduled</span>
          </div>
          <div className="flex items-center gap-1">
            <Lock className="h-3 w-3" />
            <span>Premium</span>
          </div>
        </div>

        {/* Selected Day Recipe */}
        <section className="pt-4">
          <h2 className="text-sm font-medium text-muted-foreground mb-2">
            {format(selectedDate, 'EEEE, MMMM d')}
          </h2>

          {isLoading ? (
            <div className="p-6 bg-muted rounded-xl text-center">
              <Loader2 className="h-8 w-8 mx-auto animate-spin text-muted-foreground" />
            </div>
          ) : isPremiumDay(selectedDate) ? (
            <div className="p-6 bg-muted rounded-xl text-center">
              <Lock className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="font-medium">Premium Recipe</p>
              <p className="text-sm text-muted-foreground mt-1">
                Upgrade to see recipes further ahead
              </p>
              <Link
                href="/settings"
                className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium inline-block"
              >
                Upgrade to Premium
              </Link>
            </div>
          ) : selectedEntry ? (
            <Link
              href={`/recipe/${selectedEntry.recipe.id}`}
              className="flex items-center gap-4 p-4 bg-muted rounded-xl hover:bg-muted/80"
            >
              <div className="w-16 h-16 bg-background rounded-lg flex items-center justify-center overflow-hidden relative">
                {selectedEntry.recipe.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedEntry.recipe.image_url}
                    alt={selectedEntry.recipe.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ChefHat className="h-8 w-8 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1">
                <p className="font-medium">{selectedEntry.recipe.title}</p>
                <p className="text-sm text-muted-foreground">
                  {selectedEntry.completed ? 'Completed' : 'Tap to view recipe'}
                </p>
              </div>
              {selectedEntry.completed && (
                <Check className="h-5 w-5 text-green-500" />
              )}
            </Link>
          ) : (
            <div className="p-6 bg-muted rounded-xl text-center">
              <p className="text-muted-foreground">No recipe scheduled</p>
            </div>
          )}
        </section>

        {/* Grocery List Preview */}
        <section className="pt-4">
          <h2 className="text-lg font-semibold mb-3">This Week&apos;s Groceries</h2>
          <div className="p-4 bg-muted rounded-xl">
            {isLoading ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : weeklyIngredients.length > 0 ? (
              <>
                <ul className="space-y-2 text-sm">
                  {weeklyIngredients.slice(0, 4).map((ing, i) => (
                    <li key={i}>• {ing.quantity} {ing.unit} {ing.name}</li>
                  ))}
                  {weeklyIngredients.length > 4 && (
                    <li className="text-muted-foreground">
                      • ... and {weeklyIngredients.length - 4} more items
                    </li>
                  )}
                </ul>
                <button
                  onClick={() => {
                    const text = weeklyIngredients
                      .map((ing) => `${ing.quantity} ${ing.unit} ${ing.name}`)
                      .join('\n');
                    navigator.clipboard.writeText(text);
                  }}
                  className="w-full mt-4 py-2 border rounded-lg text-sm font-medium hover:bg-background"
                >
                  Copy Full Grocery List
                </button>
              </>
            ) : (
              <p className="text-center text-muted-foreground py-4">
                No recipes scheduled this week
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
