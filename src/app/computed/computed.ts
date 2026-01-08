import { Component, computed, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-computed',
  imports: [],
  templateUrl: './computed.html',
  styleUrl: './computed.scss',
})
export class Computed {
  price = signal(300);
  // tax = signal(40);
  tax = input.required<number>();

  total = computed(() => this.price() + this.tax());
  totalOutput = output<number>();

  priceRead = this.price.asReadonly();

  changePrice() {
    this.price.set(400);
    this.totalOutput.emit(this.total());
  }
}
