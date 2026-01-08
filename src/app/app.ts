import { Component } from '@angular/core';
import { Counter } from "./counter/counter";
import { Channel } from "./channel/channel";
import { Computed } from "./computed/computed";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [Counter, Channel, Computed]
})
export class App{
  total = 0;
}
