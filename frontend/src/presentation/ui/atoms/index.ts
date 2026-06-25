/**
 * Design Tokens - Atomic UI Components
 * Nông nghiệp marketplace using Shadcn UI theme tokens
 */

// Re-export Shadcn UI components (will be installed)
// export { Button } from './button';
// export { Input } from './input';
// export { Card } from './card';

export const colors = {
  primary: {
    50: '#f0fdf4',
    200: '#bbf7d4',
    500: '#16a34a',
    600: '#166534',
    700: '#15803d',
  },
  earth: {
    500: '#7C5E3B',
    600: '#6B4C2D',
    700: '#5A3D22',
  },
  harvest: {
    400: '#FFD54F',
    500: '#FF8F00',
    600: '#F0B429',
  },
} as const;