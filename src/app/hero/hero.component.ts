import { NgFor } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';

interface SlideData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  buttonText: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [NgFor],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit, OnDestroy {

  slides: SlideData[] = [
    {
      id: 1,
      title: 'BLACK FRIDAY DEALS',
      subtitle: 'Admire Stylish Dresses & Looks',
      description: 'If we wanted to build a human-level tool to offer automated outfit advice, We need to understand people\'s fashion tastes.',
      imageUrl: 'assets/images/slide1.jpg',
      buttonText: 'Shop Now'
    },
    {
      id: 2,
      title: 'NEW COLLECTION',
      subtitle: 'Your Perfect Match',
      description: 'Fashion is a form of self-expression and autonomy at a particular period and place.',
      imageUrl: 'assets/images/slide2.jpg',
      buttonText: 'Explore'
    }
  ];

  currentSlide = 0;
  slideInterval: any;

  // Countdown Timer
  countdownInterval: any;
  timeLeft: any = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  };

  ngOnInit() {
    this.startSlideshow();
    this.startCountdown();
  }

  ngOnDestroy() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }

  startSlideshow() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  startCountdown() {
    // Set target date (30 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    this.countdownInterval = setInterval(() => {
      const now = new Date().getTime();
      const target = targetDate.getTime();
      const difference = target - now;

      if (difference > 0) {
        this.timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        };
      } else {
        this.timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
    }, 1000);
  }

  formatTime(time: number): string {
    return time.toString().padStart(2, '0');
  }
}