import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

type GradientButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
};

export function GradientButton({ className, asChild, ...props }: GradientButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      className={cn(
        'relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-white',
        'bg-gradient-to-r from-blue-600 to-emerald-500 shadow-[0_18px_45px_rgba(37,99,235,0.25)]',
        'transition-all duration-200 hover:shadow-[0_22px_55px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 active:translate-y-0',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
        className,
      )}
      {...props}
    />
  );
}

