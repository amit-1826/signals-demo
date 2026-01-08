import { Component, effect, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-channel',
  imports: [],
  templateUrl: './channel.html',
  styleUrl: './channel.scss',
})
export class Channel {

  count = signal(0);

  channel = signal({
    name: 'Frontend Forge',
    isSubscribed: false
  });

  constructor() {
    effect(() => {
      console.log(untracked(this.count));
      console.log(`Channel ${this.channel().name} is ${this.channel().isSubscribed ? 'Subscribed' : 'Not Subscribed'}`)
    });
  }

  onSubscribe() {
    this.channel.update((prevValue) => {
      return {
        ...this.channel(),
        isSubscribed: true
      }
    })

      // this.channel().isSubscribed = true;

      
  }

  changeCount() {
this.count.update((prevValue) => prevValue + 1)
  }
}
