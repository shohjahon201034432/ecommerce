import { NgFor } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';

interface Testimonial {
  id: number;
  name: string;
  image: string;
  text: string;
  rating: number;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [NgFor],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent implements OnInit, OnDestroy {

  testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      image: 'assets/images/testimonial1.jpg',
      text: 'Xtra Fashion Shop is my new favorite place to shop online! The clothes are always on trend, and the quality honestly exceeded my expectations. Everything I\'ve ordered fits beautifully and arrives quickly. I feel confident and stylish every time I wear something from here!',
      rating: 5
    },
    {
      id: 2,
      name: 'Emma Davis',
      image: 'assets/images/testimonial2.jpg',
      text: 'Shopping at Xtra Fashion has been such a great experience. The website is easy to navigate, the collections are always fresh, and their sizing is spot on. I had a small issue with one item, but their customer support team was amazing and resolved it right away. Truly reliable and fashion-forward!',
      rating: 5
    },
    {
      id: 3,
      name: 'Lisa Williams',
      image: 'assets/images/testimonial3.jpg',
      text: 'I can\'t say enough good things about Xtra Fashion Shop! From casual wear to statement pieces, I\'ve found everything I need in one place. Their delivery is fast, packaging is cute, and I always get compliments when I wear their clothes. It feels like they really understand what modern fashion is all about.',
      rating: 5
    }
  ];

  currentTestimonial = 0;
  testimonialInterval: any;
  isPaused = false;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    if (this.testimonialInterval) {
      clearInterval(this.testimonialInterval);
    }
  }

  startAutoSlide() {
    this.testimonialInterval = setInterval(() => {
      if (!this.isPaused) {
        this.nextTestimonial();
      }
    }, 5000);
  }

  nextTestimonial() {
    this.currentTestimonial = (this.currentTestimonial + 1) % this.testimonials.length;
  }

  prevTestimonial() {
    this.currentTestimonial = this.currentTestimonial === 0
      ? this.testimonials.length - 1
      : this.currentTestimonial - 1;
  }

  goToTestimonial(index: number) {
    this.currentTestimonial = index;
  }

  pauseAutoSlide() {
    this.isPaused = true;
  }

  resumeAutoSlide() {
    this.isPaused = false;
  }

  generateStars(rating: number): number[] {
    return Array.from({ length: 5 }, (_, i) => i < rating ? 1 : 0);
  }
}