import { useState, forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, ...props },
  ref
) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {label && (
        <label style={{ fontSize: 12, fontWeight: 500, color: '#4B5563' }}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        {...props}
        onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
        style={{
          height: 38,
          padding: '0 12px',
          border: `1px solid ${focused ? '#114B6B' : '#D1D5DB'}`,
          borderRadius: 6,
          fontFamily: 'Inter, sans-serif',
          fontSize: 14,
          color: '#1F2937',
          background: 'white',
          outline: 'none',
          width: '100%',
          boxShadow: focused ? '0 0 0 3px rgba(17,75,107,0.15)' : 'none',
          transition: 'border-color .15s, box-shadow .15s',
          ...props.style,
        }}
      />
    </div>
  );
});
