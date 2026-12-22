import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  color?: 'theme' | 'slate' | 'emerald' | 'blue' | 'amber' | 'rose' | 'violet';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Pill({
  active = false,
  color = 'theme',
  size = 'md',
  leftIcon,
  rightIcon,
  children,
  className = '',
  style,
  onClick,
  ...props
}: PillProps) {
  const baseStyles = `
    inline-flex items-center gap-1.5 font-medium rounded-full border
    transition-all duration-200 cursor-pointer
    focus:outline-none focus:ring-2 focus:ring-offset-2
  `;

  const sizeStyles = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };

  const activeStyles = {
    theme: 'bg-brand text-white border-transparent shadow-brand-ring',
    slate: 'bg-slate-500 text-white border-transparent btn-ring-slate',
    emerald: 'bg-emerald-600 text-white border-transparent btn-ring-success',
    blue: 'bg-blue-600 text-white border-transparent btn-ring-blue',
    amber: 'bg-amber-600 text-white border-transparent btn-ring-amber',
    rose: 'bg-rose-600 text-white border-transparent btn-ring-danger',
    violet: 'bg-violet-600 text-white border-transparent btn-ring-violet',
  };

  const inactiveStyles = {
    theme: 'bg-brand-light border-brand-border text-brand',
    slate: 'bg-slate-100 border-slate-200 text-slate-600',
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-600',
    blue: 'bg-blue-50 border-blue-200 text-blue-600',
    amber: 'bg-amber-50 border-amber-200 text-amber-600',
    rose: 'bg-rose-50 border-rose-200 text-rose-600',
    violet: 'bg-violet-50 border-violet-200 text-violet-600',
  };

  const stateClass = active ? activeStyles[color] : inactiveStyles[color];

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${stateClass} ${className}`}
      {...(style ? { style } : {})}
      onClick={onClick}
      {...props}
    >
      {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </button>
  );
}

interface SegmentedControlProps {
  options: Array<{ value: string; label: string; icon?: ReactNode }>;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  color?: 'theme' | 'slate';
}

export function SegmentedControl({
  options,
  value,
  onChange,
  className = '',
  color = 'theme',
}: SegmentedControlProps) {
  const activeBgClass = color === 'slate' ? 'bg-slate-500' : 'bg-brand';

  return (
    <div
      className={`inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/90 ${className}`}
      role="group"
      aria-label="Segmented control"
    >
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            value === option.value
              ? `${activeBgClass} text-white shadow-sm`
              : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
          }`}
          role="radio"
          aria-checked={value === option.value}
        >
          {option.icon && <span>{option.icon}</span>}
          <span>{option.label}</span>
        </button>
      ))}
    </div>
  );
}
