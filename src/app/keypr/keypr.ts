import { Component, ElementRef, ViewChild } from '@angular/core';
import { Footer } from '../footer/footer';
import { BeforeRedesign } from './before-redesign/before-redesign';
import { AfterRedesign } from './after-redesign/after-redesign';

@Component({
  selector: 'app-keypr',
  imports: [Footer, BeforeRedesign, AfterRedesign],
  templateUrl: './keypr.html',
  styleUrl: './keypr.css',
})
export class Keypr {
  protected readonly keyprSectionPaddingTop = 'py-20';
  protected readonly keyprSection2TopPhone1 = 'keypr-section2-top-phone-1.svg';
  protected readonly keyprSection2TopPhone2 = 'keypr-section2-top-phone-2.svg';
  protected readonly keyprSection2TopPhone3 = 'keypr-section2-top-phone-3.svg'
  protected readonly keyprSection2BottomRightPhone = 'keypr-section2-bottomright-phone.svg';
  protected readonly keyprSection2BottomLeft1 = 'keypr-section2-bottomleft-1.svg';
  protected readonly keyprSection2BottomLeft2 = 'keypr-section2-bottomleft-2.svg';

  protected readonly phones: string[] = [
    'scroll-phone-1.svg',
    'scroll-phone-2.svg',
    'scroll-phone-3.svg',
    'scroll-phone-4.svg',
    'scroll-phone-5.svg',
    'scroll-phone-6.svg',
    'scroll-phone-7.svg',
    'scroll-phone-8.svg',
    'scroll-phone-9.svg',
    'scroll-phone-10.svg',
  ];

  @ViewChild('phoneContainer')
  phoneContainer!: ElementRef<HTMLDivElement>;

  isHovered = false;

  private isDragging = false;
  private startX = 0;
  private scrollPosition = 0;
  private animationFrame = 0;

  private readonly speed = 1;

  ngAfterViewInit(): void {
    const container = this.phoneContainer.nativeElement;

    this.scrollPosition = (container.scrollWidth + 16) / 2;

    container.scrollLeft = this.scrollPosition;

    this.animate();
  }

  private animate = (): void => {
    const container = this.phoneContainer.nativeElement;
    const halfWidth = container.scrollWidth / 2;

    if (!this.isHovered && !this.isDragging) {
      this.scrollPosition += this.speed;
    }

    if (this.scrollPosition >= halfWidth) {
      this.scrollPosition -= halfWidth;
    }

    if (this.scrollPosition < 0) {
      this.scrollPosition += halfWidth;
    }

    container.scrollLeft = this.scrollPosition;

    this.animationFrame = requestAnimationFrame(this.animate);
  };

  startDrag(event: PointerEvent): void {
    this.isDragging = true;
    this.startX = event.clientX;

    this.phoneContainer.nativeElement.setPointerCapture(
      event.pointerId
    );
  }

  onDrag(event: PointerEvent): void {
    if (!this.isDragging) return;

    const deltaX = event.clientX - this.startX;

    this.scrollPosition -= deltaX;
    this.startX = event.clientX;
  }

  endDrag(event: PointerEvent): void {
    this.isDragging = false;

    const container = this.phoneContainer.nativeElement;

    if (container.hasPointerCapture(event.pointerId)) {
      container.releasePointerCapture(event.pointerId);
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationFrame);
  }

  protected readonly slides: string[] = [
    'keypr-comparison-1.svg',
    'keypr-comparison-2.svg',
  ];

  protected activeSlide = 0;

  private touchStartX = 0;

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  onTouchEnd(event: TouchEvent): void {
    const touchEndX = event.changedTouches[0].screenX;
    const difference = this.touchStartX - touchEndX;

    if (Math.abs(difference) < 50) return;

    if (difference > 0) {
      this.activeSlide = Math.min(
        this.activeSlide + 1,
        this.slides.length - 1
      );
    } else {
      this.activeSlide = Math.max(
        this.activeSlide - 1,
        0
      );
    }
  }
}
