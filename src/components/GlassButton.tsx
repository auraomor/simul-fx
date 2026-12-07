import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface BaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

type ButtonProps =
  | (BaseProps & {
      to: string;
      href?: never;
      onClick?: () => void;
    })
  | (BaseProps & {
      href: string;
      external?: boolean;
      to?: never;
      onClick?: () => void;
    })
  | (BaseProps & {
      onClick?: () => void;
      type?: 'button' | 'submit' | 'reset';
      to?: never;
      href?: never;
    });

export function GlassButton(props: ButtonProps) {
  const {
    children,
    variant = 'secondary',
    size = 'md',
    className = '',
  } = props;

  const sizeClasses =
    size === 'sm'
      ? 'min-h-[40px] px-4 py-2 text-xs'
      : size === 'lg'
        ? 'min-h-[48px] px-7 py-3.5 text-sm'
        : 'min-h-[44px] px-5 py-2.5 text-sm';

  const variantClasses =
    variant === 'primary'
      ? 'glass-btn-primary text-[#EAF4FF] font-semibold'
      : variant === 'ghost'
        ? 'text-[#91A3BA] hover:text-[#EAF4FF] hover:bg-white/5 border border-transparent'
        : 'glass-btn-secondary text-[#EAF4FF] font-medium';

  const shared = `inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 active:scale-[0.98] ${sizeClasses} ${variantClasses} ${className}`.trim();

  if ('to' in props && typeof props.to === 'string') {
    return (
      <Link to={props.to} onClick={props.onClick} className={shared}>
        {children}
      </Link>
    );
  }

  if ('href' in props && typeof props.href === 'string') {
    const isExternal = props.external ?? true;
    return (
      <a
        href={props.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        onClick={props.onClick}
        className={shared}
      >
        {children}
      </a>
    );
  }

  const buttonType = 'type' in props && props.type ? props.type : 'button';

  return (
    <button
      type={buttonType}
      onClick={props.onClick}
      className={shared}
    >
      {children}
    </button>
  );
}
