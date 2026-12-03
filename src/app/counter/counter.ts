import { Component, inject } from '@angular/core';
import { CounterStore } from '../store/counter.store';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
  providers: [CounterStore]
})
export class Counter {

  counterStore = inject(CounterStore);




}
