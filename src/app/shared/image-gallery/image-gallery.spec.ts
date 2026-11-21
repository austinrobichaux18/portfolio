import { TestBed } from '@angular/core/testing';
import { ImageGallery } from './image-gallery';

const images = [
  { src: '/a.webp', alt: 'A' },
  { src: '/b.webp', alt: 'B' },
];

describe('ImageGallery', () => {
  function create(list = images, phone = false) {
    const fixture = TestBed.createComponent(ImageGallery);
    fixture.componentRef.setInput('images', list);
    fixture.componentRef.setInput('phone', phone);
    fixture.detectChanges();
    return fixture;
  }

  it('shows the first image and swaps it when a thumbnail is clicked', () => {
    const fixture = create();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.hero')!.getAttribute('src')).toBe('/a.webp');
    el.querySelectorAll<HTMLButtonElement>('.thumbs button')[1].click();
    fixture.detectChanges();
    expect(el.querySelector('.hero')!.getAttribute('src')).toBe('/b.webp');
    expect(el.querySelector('.hero')!.getAttribute('alt')).toBe('B');
  });

  it('hides thumbnails for a single image', () => {
    const el: HTMLElement = create([images[0]]).nativeElement;
    expect(el.querySelector('.thumbs')).toBeNull();
  });

  it('marks phone galleries on the host', () => {
    const el: HTMLElement = create(images, true).nativeElement;
    expect(el.classList.contains('phone')).toBe(true);
  });
});
