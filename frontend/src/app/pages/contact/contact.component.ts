import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { SeoService } from '../../core/services/seo.service';
import { ContactService } from '../../core/services/contact.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { GlassCardComponent } from '../../shared/components/glass-card/glass-card.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'sn-contact',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonComponent,
    GlassCardComponent,
    IconComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './contact.component.html',
})
export class ContactComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactService);

  readonly state = signal<SubmitState>('idle');

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    company: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Contact us',
      description:
        'Get in touch with the Assist Node team — questions about pricing, security, or enterprise plans. We usually reply within one business day.',
      path: '/contact',
    });
  }

  submit(): void {
    if (this.form.invalid || this.state() === 'submitting') {
      this.form.markAllAsTouched();
      return;
    }

    this.state.set('submitting');
    this.contactService.sendMessage(this.form.getRawValue()).subscribe({
      next: () => {
        this.state.set('success');
        this.form.reset();
      },
      error: () => this.state.set('error'),
    });
  }

  fieldBorderClass(name: 'name' | 'email' | 'company' | 'message'): string {
    const control = this.form.get(name);
    return control?.invalid && control?.touched
      ? 'border-red-400'
      : 'border-ink-900/15 dark:border-white/15';
  }
}
