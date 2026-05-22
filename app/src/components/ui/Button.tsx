import { useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'outline' | 'ghost' | 'danger' | 'secondary';
type Size = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const BASE_STYLES = {
  primary:   { bg: '#114B6B',  hover: '#1D83B9', color: '#fff',     border: 'none' },
  outline:   { bg: 'transparent', hover: '#F9FAFB', color: '#374151', border: '1px solid #D1D5DB' },
  ghost:     { bg: 'transparent', hover: 'rgba(17,75,107,0.08)', color: '#114B6B', border: 'none' },
  danger:    { bg: '#DC2626',  hover: '#B91C1C', color: '#fff',     border: 'none' },
  secondary: { bg: '#E26C09',  hover: '#C45E08', color: '#fff',     border: 'none' },
};

export function Button({ variant = 'primary', size = 'md', children, disabled, ...rest }: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  const v = BASE_STYLES[variant];
  const h = size === 'sm' ? 32 : 38;
  const px = size === 'sm' ? 12 : 16;
  const fs = size === 'sm' ? 12 : 14;

  return (
    <button
      {...rest}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: h,
        padding: `0 ${px}px`,
        borderRadius: 6,
        fontFamily: 'Inter, sans-serif',
        fontSize: fs,
        fontWeight: 500,
        background: hovered && !disabled ? v.hover : v.bg,
        color: v.color,
        border: v.border,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        transition: 'background 0.12s ease, border-color 0.12s',
        whiteSpace: 'nowrap',
        ...rest.style,
      }}
    >
      {children}
    </button>
  );
}
