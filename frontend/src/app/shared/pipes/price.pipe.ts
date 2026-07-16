import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'price', standalone: true })
export class PricePipe implements PipeTransform {
  transform(cents: number): string {
    return `$${(cents / 100).toFixed(0)}`;
  }
}
