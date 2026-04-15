import { Component, signal } from '@angular/core';
import { single } from 'rxjs';

@Component({
  selector: 'app-increment-test',
  imports: [],
  templateUrl: './increment-test.component.html',
  styleUrl: './increment-test.component.css'
})
export class IncrementTestComponent {
  incrementValue = signal(0);
  increment(){
    this.incrementValue.update((incrementValue) => incrementValue + 1);
  }
  decrement(){
    this.incrementValue.update((incrementValue) => incrementValue - 1);
  }
  default(){
    this.incrementValue.set(0);
  }

}
