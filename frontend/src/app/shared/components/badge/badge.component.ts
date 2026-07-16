import { Component, input } from '@angular/core';

@Component({
  selector: 'sn-badge',
  standalone: true,
  template: `
    <span
      class="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[rgb(var(--sn-text-muted))]"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-spark-gradient"></span>
      <ng-content />
    </span>
  `,
})
export class BadgeComponent {
  tone = input<'default'>('default');
}
