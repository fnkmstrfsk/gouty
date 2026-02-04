'use client';

import { useState } from 'react';
import { Check, Copy, Share2, ShoppingCart, X } from 'lucide-react';

interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  notes?: string;
}

interface ShoppingListProps {
  ingredients: Ingredient[];
  recipeName: string;
}

export function ShoppingList({ ingredients, recipeName }: ShoppingListProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState(false);
  const [showList, setShowList] = useState(false);

  const toggleItem = (itemName: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(itemName)) {
      newChecked.delete(itemName);
    } else {
      newChecked.add(itemName);
    }
    setCheckedItems(newChecked);
  };

  const formatIngredient = (ing: Ingredient) => {
    let text = `${ing.quantity} ${ing.unit} ${ing.name}`;
    if (ing.notes) text += ` (${ing.notes})`;
    return text;
  };

  const getListText = () => {
    const header = `Shopping List for ${recipeName}\n${'='.repeat(30)}\n\n`;
    const items = ingredients.map((ing) => `- ${formatIngredient(ing)}`).join('\n');
    return header + items;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getListText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Shopping List - ${recipeName}`,
          text: getListText(),
        });
      } catch {
        // User cancelled or share failed
        console.log('Share cancelled or failed');
      }
    } else {
      handleCopy();
    }
  };

  if (!showList) {
    return (
      <button
        onClick={() => setShowList(true)}
        className="w-full mt-3 py-2 border rounded-lg text-sm font-medium hover:bg-muted flex items-center justify-center gap-2"
      >
        <ShoppingCart className="h-4 w-4" />
        View Shopping List
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-background">
      <div className="flex flex-col h-full">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Shopping List</h2>
          <button onClick={() => setShowList(false)} className="p-2 hover:bg-muted rounded-full">
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Actions */}
        <div className="flex gap-2 p-4 border-b">
          <button
            onClick={handleCopy}
            className="flex-1 py-2 px-4 border rounded-lg text-sm font-medium hover:bg-muted flex items-center justify-center gap-2"
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied!' : 'Copy List'}
          </button>
          <button
            onClick={handleShare}
            className="flex-1 py-2 px-4 border rounded-lg text-sm font-medium hover:bg-muted flex items-center justify-center gap-2"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-sm text-muted-foreground mb-4">{recipeName}</p>
          <ul className="space-y-2">
            {ingredients.map((ing, i) => (
              <li key={i}>
                <button
                  onClick={() => toggleItem(ing.name)}
                  className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors ${
                    checkedItems.has(ing.name)
                      ? 'bg-muted/50 text-muted-foreground line-through'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  <div
                    className={`w-5 h-5 mt-0.5 border-2 rounded flex-shrink-0 flex items-center justify-center ${
                      checkedItems.has(ing.name) ? 'bg-primary border-primary' : ''
                    }`}
                  >
                    {checkedItems.has(ing.name) && <Check className="h-3 w-3 text-primary-foreground" />}
                  </div>
                  <span>
                    <span className="font-medium">
                      {ing.quantity} {ing.unit}
                    </span>{' '}
                    {ing.name}
                    {ing.notes && <span className="text-muted-foreground"> ({ing.notes})</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Progress */}
        <div className="p-4 border-t">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress</span>
            <span>
              {checkedItems.size} / {ingredients.length} items
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${(checkedItems.size / ingredients.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
