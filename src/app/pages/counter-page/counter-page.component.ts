import { Component, signal } from '@angular/core';

@Component({
  templateUrl: './counter-page.component.html',
})
export class CounterPageComponent {
  counterSignal = signal(0);

  incrementBy(value: number = 1) {
    this.counterSignal.update((v) => v + value);
  }

  resetCounter() {
    this.counterSignal.set(0);
  }
}
