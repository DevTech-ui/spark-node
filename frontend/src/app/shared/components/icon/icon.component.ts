import { Component, input } from '@angular/core';

export type IconName =
  | 'zap'
  | 'layers'
  | 'shield'
  | 'chart'
  | 'plug'
  | 'users'
  | 'check'
  | 'arrow-right'
  | 'mail'
  | 'phone'
  | 'map-pin'
  | 'sparkles';

@Component({
  selector: 'sn-icon',
  standalone: true,
  host: { class: 'inline-flex shrink-0' },
  template: `
    <svg
      [attr.viewBox]="'0 0 24 24'"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="h-full w-full"
    >
      @switch (name()) {
        @case ('zap') {
          <path d="M13 2 3 14h7l-1 8 11-14h-7l0-6z" />
        }
        @case ('layers') {
          <path d="m12 2 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 17 9 5 9-5" />
        }
        @case ('shield') {
          <path d="M12 2 4 5v6c0 5 3.4 8.4 8 11 4.6-2.6 8-6 8-11V5l-8-3Z" />
          <path d="m9 12 2 2 4-4" />
        }
        @case ('chart') {
          <path d="M3 3v18h18" />
          <path d="M7 15v3M12 10v8M17 6v12" />
        }
        @case ('plug') {
          <path d="M9 2v4M15 2v4M7 6h10l-1 5a4 4 0 0 1-8 0L7 6Z" />
          <path d="M12 15v7" />
        }
        @case ('users') {
          <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
          <circle cx="10" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        }
        @case ('check') {
          <path d="M20 6 9 17l-5-5" />
        }
        @case ('arrow-right') {
          <path d="M5 12h14M13 6l6 6-6 6" />
        }
        @case ('mail') {
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        }
        @case ('phone') {
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2Z" />
        }
        @case ('map-pin') {
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        }
        @case ('sparkles') {
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2" />
        }
      }
    </svg>
  `,
})
export class IconComponent {
  name = input.required<IconName>();
}
