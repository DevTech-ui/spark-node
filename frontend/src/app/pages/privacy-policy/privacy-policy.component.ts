import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

interface PolicySection {
  title: string;
  paragraphs: string[];
}

@Component({
  selector: 'sn-privacy-policy',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './privacy-policy.component.html',
})
export class PrivacyPolicyComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Privacy Policy',
      description:
        'How Assist Node collects, uses, and protects your information, plus our refund and return policy.',
      path: '/privacy-policy',
    });
  }

  protected readonly lastUpdated = 'August 2026';

  protected readonly sections: PolicySection[] = [
    {
      title: '1. Information we collect',
      paragraphs: [
        'When you create an account, purchase a template, or contact us, we collect information such as your name, email address, billing details, and country.',
        'We also collect basic usage data — pages visited, device and browser type — to help us improve the site.',
      ],
    },
    {
      title: '2. How we use your information',
      paragraphs: [
        'We use your information to process purchases, deliver the templates you buy, respond to support requests, and send important account or order updates.',
        'We do not sell your personal information to third parties.',
      ],
    },
    {
      title: '3. Payment information',
      paragraphs: [
        'Payments are processed by our third-party payment providers. We do not store your full card details on our servers.',
      ],
    },
    {
      title: '4. Refund & return policy',
      paragraphs: [
        'Once a purchase is completed, the amount paid is not refunded in cash under any circumstances.',
        'Instead, eligible orders are resolved as store credit (points) that can be used towards a future purchase, or as a product exchange for another template of equal value.',
        'To request a store-credit or exchange, contact our support team within a reasonable time of your purchase with your order details.',
      ],
    },
    {
      title: '5. Data retention & security',
      paragraphs: [
        'We keep your account and order information for as long as your account is active or as needed to comply with legal obligations.',
        'We use reasonable technical and organizational measures to protect your data, but no method of transmission or storage is 100% secure.',
      ],
    },
    {
      title: '6. Your rights',
      paragraphs: [
        'You can request access to, correction of, or deletion of your personal information at any time by contacting us.',
      ],
    },
    {
      title: '7. Changes to this policy',
      paragraphs: [
        'We may update this policy from time to time. Continued use of Assist Node after changes are posted means you accept the updated policy.',
      ],
    },
    {
      title: '8. Contact us',
      paragraphs: [
        'If you have any questions about this policy or our refund and return terms, please reach out via our contact page.',
      ],
    },
  ];
}
