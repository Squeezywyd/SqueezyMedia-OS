import { type ButtonHTMLAttributes, type SelectHTMLAttributes, type InputHTMLAttributes, type ReactNode, useEffect, useState } from 'react';

// ─── Button ───────────────────────────────────────────────────────────────────
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-sm' };
  const variants = {
    primary: 'bg-amber-600 hover:bg-amber-500 text-black',
    secondary: 'bg-[#1a1a1a] hover:bg-[#222] border border-[#2a2a2a] text-[#f0ece4]',
    ghost: 'hover:bg-[#1a1a1a] text-[#8a8a8a] hover:text-[#f0ece4]',
    danger: 'bg-red-900/30 hover:bg-red-800/40 border border-red-800/40 text-red-400',
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
interface CardProps { children: ReactNode; className?: string; }
export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-[#111111] border border-[#1e1e1e] rounded-lg ${className}`}>
      {children}
    </div>
  );
}

// ─── Input ────────────────────────────────────────────────────────────────────
interface InputProps extends InputHTMLAttributes<HTMLInputElement> { label?: string; }
export function Input({ label, className = '', id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-medium text-[#8a8a8a] uppercase tracking-widest">{label}</label>}
      <input
        id={id}
        className={`bg-[#0d0d0d] border border-[#222] rounded text-[#f0ece4] placeholder-[#3a3a3a] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#c9973a] transition-colors ${className}`}
        {...props}
      />
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> { label?: string; options: { value: string; label: string }[]; }
export function Select({ label, options, className = '', id, ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-xs font-medium text-[#8a8a8a] uppercase tracking-widest">{label}</label>}
      <select
        id={id}
        className={`bg-[#0d0d0d] border border-[#222] rounded text-[#f0ece4] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#c9973a] transition-colors appearance-none cursor-pointer ${className}`}
        {...props}
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
interface BadgeProps { children: ReactNode; variant?: 'amber' | 'neutral' | 'green' | 'blue'; }
export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  const variants = {
    amber: 'bg-amber-950/60 text-amber-400 border border-amber-800/40',
    neutral: 'bg-[#1a1a1a] text-[#8a8a8a] border border-[#222]',
    green: 'bg-green-950/40 text-green-400 border border-green-800/30',
    blue: 'bg-blue-950/40 text-blue-400 border border-blue-800/30',
  };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${variants[variant]}`}>{children}</span>;
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
interface SkeletonProps { className?: string; }
export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`skeleton ${className}`} />;
}

// ─── Toast ────────────────────────────────────────────────────────────────────
interface ToastProps { message: string; visible: boolean; }
export function Toast({ message, visible }: ToastProps) {
  return (
    <div className={`fixed bottom-6 right-6 z-50 bg-[#1a1a1a] border border-[#2a2a2a] text-[#f0ece4] text-sm px-4 py-3 rounded-lg shadow-2xl flex items-center gap-2 transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
      <span className="text-amber-400">✓</span>
      {message}
    </div>
  );
}

export function useToast() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');

  const show = (msg: string) => {
    setMessage(msg);
    setVisible(true);
  };

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(t);
  }, [visible]);

  return { visible, message, show };
}

// ─── Section Header ───────────────────────────────────────────────────────────
interface SectionHeaderProps { label: string; title: string; children?: ReactNode; }
export function SectionHeader({ label, title, children }: SectionHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <p className="text-xs font-medium text-amber-600 uppercase tracking-[0.2em] mb-1">{label}</p>
        <h2 className="text-xl font-semibold text-[#f0ece4] tracking-tight">{title}</h2>
      </div>
      {children}
    </div>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
export function Divider({ className = '' }: { className?: string }) {
  return <div className={`border-t border-[#1e1e1e] ${className}`} />;
}
