import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';

export interface SeoData {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

const SITE_NAME = 'Assist Node';
const DEFAULT_IMAGE = '/assets/og/sparknode-og.png';

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document,
  ) {}

  update(data: SeoData): void {
    const fullTitle = `${data.title} · ${SITE_NAME}`;
    const url = `${environment.siteUrl}${data.path ?? ''}`;
    const image = `${environment.siteUrl}${data.image ?? DEFAULT_IMAGE}`;

    this.title.setTitle(fullTitle);

    this.setTag('description', data.description);
    this.setTag('og:title', fullTitle);
    this.setTag('og:description', data.description);
    this.setTag('og:url', url);
    this.setTag('og:image', image);
    this.setTag('og:type', 'website');
    this.setTag('og:site_name', SITE_NAME);
    this.setTag('twitter:card', 'summary_large_image');
    this.setTag('twitter:title', fullTitle);
    this.setTag('twitter:description', data.description);
    this.setTag('twitter:image', image);

    this.setCanonical(url);
  }

  private setTag(property: string, content: string): void {
    if (property.startsWith('og:') || property.startsWith('twitter:')) {
      this.meta.updateTag({ property, content });
    } else {
      this.meta.updateTag({ name: property, content });
    }
  }

  private setCanonical(url: string): void {
    let link: HTMLLinkElement | null = this.document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
