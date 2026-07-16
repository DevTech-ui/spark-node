import { Component, input } from '@angular/core';

@Component({
  selector: 'sn-glass-card',
  standalone: true,
  template: `
    <div
      class="glass-panel group relative overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1"
      [class.hover:shadow-glow-spark]="glow() === 'spark'"
      [class.hover:shadow-glow-node]="glow() === 'node'"
    >
      <div
        class="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        [class.bg-spark-radial]="glow() !== 'none'"
      ></div>
      <div class="relative z-10">
        <ng-content />
      </div>
    </div>
  `,
})
export class GlassCardComponent {
  glow = input<'spark' | 'node' | 'none'>('none');
}
