import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Carousel } from "../carousel/carousel";


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Carousel],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements AfterViewInit, OnDestroy {

  @ViewChild('track', { static: false }) track!: ElementRef<HTMLDivElement>;
  @ViewChild('wrapper', { static: false }) wrapper!: ElementRef<HTMLDivElement>;

  private rafId: number = 0;
  private speed = 0.6;
  private x = 0;

  ngAfterViewInit(): void {
    const trackEl = this.track.nativeElement;

    // Duplicate items once
    trackEl.innerHTML += trackEl.innerHTML;

    const itemWidth =
      trackEl.children[0].getBoundingClientRect().width + 30;

    const itemCount = trackEl.children.length / 2;
    const totalWidth = itemCount * itemWidth;

    const animate = () => {
      this.x -= this.speed;

      if (Math.abs(this.x) >= totalWidth) {
        this.x = 0;
      }

      trackEl.style.transform = `translateX(${this.x}px)`;
      this.rafId = requestAnimationFrame(animate);
    };

    animate();
  }

  ngOnDestroy(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }
}