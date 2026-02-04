'use client';

import { Flame } from 'lucide-react';

interface StreakDisplayProps {
  streak: number;
  showMotivation?: boolean;
}

const motivationalMessages = [
  { min: 0, max: 0, message: "Start your cooking journey today!" },
  { min: 1, max: 2, message: "Great start! Keep it going!" },
  { min: 3, max: 6, message: "You're building a habit!" },
  { min: 7, max: 13, message: "One week strong!" },
  { min: 14, max: 29, message: "Two weeks of cooking mastery!" },
  { min: 30, max: 59, message: "A month of culinary excellence!" },
  { min: 60, max: 89, message: "You're a cooking champion!" },
  { min: 90, max: Infinity, message: "Legendary chef status!" },
];

export function StreakDisplay({ streak, showMotivation = true }: StreakDisplayProps) {
  const getMessage = () => {
    const match = motivationalMessages.find(
      (m) => streak >= m.min && streak <= m.max
    );
    return match?.message || "Keep cooking!";
  };

  const getFlameColor = () => {
    if (streak >= 30) return 'text-orange-500';
    if (streak >= 7) return 'text-yellow-500';
    return 'text-orange-400';
  };

  const getFlameSize = () => {
    if (streak >= 30) return 'h-8 w-8';
    if (streak >= 7) return 'h-7 w-7';
    return 'h-6 w-6';
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`relative ${streak > 0 ? 'animate-bounce' : ''}`} style={{ animationDuration: '2s' }}>
        <Flame className={`${getFlameSize()} ${getFlameColor()}`} />
        {streak >= 7 && (
          <Flame
            className={`absolute top-0 left-0 ${getFlameSize()} ${getFlameColor()} opacity-50 blur-sm`}
          />
        )}
      </div>
      <div>
        <span className="font-bold text-lg">{streak}</span>
        <span className="text-sm text-muted-foreground ml-1">day streak</span>
      </div>
      {showMotivation && streak > 0 && (
        <span className="text-xs text-muted-foreground hidden sm:inline">
          {getMessage()}
        </span>
      )}
    </div>
  );
}
