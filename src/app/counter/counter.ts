import { Component, computed, isSignal, OnInit, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter implements OnInit {
  count = signal(0);

  anotherCount = 0;

  ngOnInit(): void {
    console.log(isSignal(this.count));
    console.log(isSignal(this.anotherCount));
  }

  onChange() {
    this.count.set(4);
  }

  onIncrement() {
    this.count.update((currentValue) => currentValue + 1);
  }
}
