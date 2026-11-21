// Screenshot gallery: one large image plus clickable thumbnails. `phone` frames tall portrait shots instead of 16:9.
import { Component, input, signal } from '@angular/core';
import { GalleryImage } from '../../core/models/GalleryImage';

@Component({
  selector: 'app-image-gallery',
  templateUrl: './image-gallery.html',
  styleUrl: './image-gallery.scss',
  host: { '[class.phone]': 'phone()' },
})
export class ImageGallery {
  images = input.required<GalleryImage[]>();
  phone = input(false);

  selected = signal(0);
}
