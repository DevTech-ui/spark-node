import { Component, input } from '@angular/core';

@Component({
  selector: 'sn-logo',
  standalone: true,
  template: `
    <span class="inline-flex items-center gap-2 select-none" [class.text-lg]="size() === 'sm'" [class.text-2xl]="size() === 'md'" [class.text-3xl]="size() === 'lg'">
      <span
        class="relative grid place-items-center rounded-xl bg-spark-gradient shadow-glow-spark"
        [class.h-7]="size() === 'sm'" [class.w-7]="size() === 'sm'"
        [class.h-9]="size() === 'md'" [class.w-9]="size() === 'md'"
        [class.h-11]="size() === 'lg'" [class.w-11]="size() === 'lg'"
      >
        <svg viewBox="0 0 24 24" class="h-[60%] w-[60%] fill-white" aria-hidden="true">
          <path d="M13 2 3 14h7l-1 8 11-14h-7l0-6z" />
        </svg>
      </span>
      <span class="font-display font-bold tracking-tight">
        Assist<span class="text-gradient">Node</span>
      </span>
    </span>
  `,
})
export class LogoComponent {
  size = input<'sm' | 'md' | 'lg'>('md');
}
