import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'glass' | 'ghost' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'sn-button',
  standalone: true,
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      class="group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none"
      [class]="sizeClasses[size()]"
      [ngClass]="variantClasses[variant()]"
    >
      <ng-content select="[icon-left]" />
      <ng-content />
      <ng-content select="[icon-right]" />
    </button>
  `,
  imports: [NgClass],
})
export class ButtonComponent {
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input(false);

  protected readonly sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  protected readonly variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-spark-gradient text-white shadow-glow-spark hover:shadow-[0_0_50px_-6px_rgba(253,92,10,0.75)] hover:-translate-y-0.5 active:translate-y-0',
    glass:
      'glass text-[rgb(var(--sn-text))] hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0',
    outline:
      'border border-ink-300/40 dark:border-white/15 text-[rgb(var(--sn-text))] hover:border-spark-400 hover:text-spark-500 hover:-translate-y-0.5',
    ghost:
      'text-[rgb(var(--sn-text))] hover:bg-ink-900/5 dark:hover:bg-white/5',
  };
}
