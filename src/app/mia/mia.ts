import { Component, ElementRef, signal, ViewChild } from '@angular/core';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-mia',
  imports: [Footer],
  templateUrl: './mia.html',
  styleUrl: './mia.css',
})
export class Mia {
  protected readonly miaSlider1Img1 = 'mia-slider1-1.svg';
  protected readonly miaSlider1Img2 = 'mia-slider1-2.svg';
  protected readonly miaSlider2Img1 = 'mia-slider2-1.svg';
  protected readonly miaSlider2Img2 = 'mia-slider2-2.svg';
  protected readonly miaSlider3Img1 = 'mia-slider3-1.svg';
  protected readonly miaSlider3Img2 = 'mia-slider3-2.svg';
  protected readonly miaPart4Phone = 'mia-part4-phone.svg';
  protected readonly floatingAppIcon1 = 'floating-app-icon1.svg';
  protected readonly floatingAppIcon2 = 'floating-app-icon2.svg';
  protected readonly handNotes = 'hand-notes.svg';
  protected readonly miaBanner = 'mia_banner.svg';
  protected readonly miaSlideArrow = 'mia-slide-arrow.svg';
  protected readonly miaPrototypeVideo = 'mia_prototype.mp4';
  protected readonly miaPrototypeLink = 'https://www.figma.com/proto/ky6ehWzKFGmecPPoFZ1FwD/Portfolio?node-id=90-14818&t=LGjVeyia6C7pNoMj-0&scaling=scale-down&content-scaling=fixed&page-id=89%3A16&starting-point-node-id=90%3A40685';
  protected readonly miaSectionPaddingTop = 'py-20';

  currentSlide = 0;

  slides = [
    {
      title: 'Discover',
      description:
        'Help is there when you need it, without interrupting the conversation.',
      image1: this.miaSlider1Img1,
      image2: this.miaSlider1Img2
    },
    {
      title: 'Ask',
      description:
        "Users don't need to learn prompts. They simply ask MIA the way they'd ask a friend.",
      image1: this.miaSlider2Img1,
      image2: this.miaSlider2Img2
    },
    {
      title: 'Act',
      description:
        'Suggestions turn existing compatibility signals into something users can actually act on.',
      image1: this.miaSlider3Img1,
      image2: this.miaSlider3Img2
    }
  ];

  nextSlide() {
    this.currentSlide =
      (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  @ViewChild('miaVideo') video!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const video = this.video.nativeElement;

    video.muted = true; // important for autoplay
    video.play().catch(err => console.error(err));
  }
}
