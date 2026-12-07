import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'deep';
  interactive?: boolean;
}

export function GlassCard({
  children,
  className = '',
  variant = 'default',
  interactive = false,
}: GlassCardProps) {
  const baseVariant =
    variant === 'elevated'
      ? 'glass-panel-elevated'
      : variant === 'deep'
        ? 'glass-panel-deep'
        : 'glass-card';

  const interactiveClass = interactive
    ? 'glass-card-interactive hover:-translate-y-0.5'
    : '';

  return (
    <div
      className={`rounded-2xl ${baseVariant} ${interactiveClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
