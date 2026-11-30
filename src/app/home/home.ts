import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  protected readonly title = 'babli-portfolio';
  protected readonly linkedInLink = 'https://www.linkedin.com/in/shreya-dey-89110b17b?utm_source=share_via&utm_content=profil&utm_medium=member_android';
  protected readonly resumeLink = 'https://docs.google.com/document/d/1EfoNi8O8nayJKVQbQyuvFfbfraulWI2s/edit?usp=sharing&ouid=111748695241714160162&rtpof=true&sd=true';
  protected readonly about_profile = 'header_profile.jpg';
  protected readonly about_pin = 'header_pin.svg';
  protected readonly about_arrow = 'header_arrow.svg';
  protected readonly previously = 'uptye.png';
  protected readonly currently = 'keypr.png';
  protected readonly work_card1 = 'work-card1.jpg';
  protected readonly gallery_1 = 'gallery-1.svg';
  protected readonly gallery_2 = 'gallery-2.svg';
  protected readonly gallery_3 = 'gallery-3.svg';
  protected readonly gallery_4 = 'gallery-4.svg';
  protected readonly gallery_5 = 'gallery-5.svg';
  protected readonly gallery_6 = 'gallery-6.svg';
  protected readonly bts1 = 'bts-1.svg';
  protected readonly bts2 = 'bts-2.svg';
  protected readonly bts3 = 'bts-3.svg';
  protected readonly bts4 = 'bts-4.svg';
  protected readonly miaBanner = 'mia_banner.svg';

  activeSection = signal('about');

  ngOnInit() {
    const sections = document.querySelectorAll('section');
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.6,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.activeSection.set(entry.target.id);
          console.log('Active Section:', this.activeSection);
        }
      });
    }, options);

    sections.forEach((section) => observer.observe(section));
  }
}
