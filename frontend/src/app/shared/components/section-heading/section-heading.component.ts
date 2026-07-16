import { Component, input } from '@angular/core';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'sn-section-heading',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <div class="mx-auto max-w-2xl text-center" [class.mx-0]="align() === 'left'" [class.text-left]="align() === 'left'">
      @if (eyebrow()) {
        <p snReveal class="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-spark-500">
          {{ eyebrow() }}
        </p>
      }
      <h2 snReveal [snRevealDelay]="80" class="font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {{ title() }}
      </h2>
      @if (description()) {
        <p snReveal [snRevealDelay]="160" class="mt-4 text-lg text-[rgb(var(--sn-text-muted))]">
          {{ description() }}
        </p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  eyebrow = input<string>('');
  title = input.required<string>();
  description = input<string>('');
  align = input<'center' | 'left'>('center');
}
