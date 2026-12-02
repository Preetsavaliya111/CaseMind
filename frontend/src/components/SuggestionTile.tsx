import React from 'react';
import { cn } from '@/utils';

export interface SuggestionTileProps {
  prompt: string;
  disabled?: boolean;
  onClick: () => void;
}

export const SuggestionTile: React.FC<SuggestionTileProps> = ({ prompt, disabled, onClick }) => (
  <button
    disabled={disabled}
    onClick={onClick}
    className={cn(
      'rounded-xl border border-subtle bg-elevated p-3 text-left text-xs leading-relaxed transition-colors',
      'hover:border-primary/40 hover:bg-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
      disabled && 'cursor-not-allowed opacity-50'
    )}
  >
    {prompt}
  </button>
);
