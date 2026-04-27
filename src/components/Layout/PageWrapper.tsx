import type { ReactNode } from 'react';

interface PageWrapperProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function PageWrapper({ children, title, subtitle }: PageWrapperProps) {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-[#f0ece4]">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-[#555]">{subtitle}</p>}
      </div>
      {children}
    </main>
  );
}
