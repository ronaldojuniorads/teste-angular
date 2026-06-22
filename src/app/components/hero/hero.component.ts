import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  @Output() orderClick = new EventEmitter<void>();

  liked = signal(false);
  likeCount = signal(6042);

  toggleLike(): void {
    this.liked.update((v) => !v);
    this.likeCount.update((v) => (this.liked() ? v + 1 : v - 1));
  }
}
