import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { GalleryImage } from '@/types/database';

interface GallerySectionProps {
  title?: string;
  images: GalleryImage[];
  maxDisplay?: number;
}

export function GallerySection({
  title = 'Gallery',
  images,
  maxDisplay = 6,
}: GallerySectionProps) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const display = images.slice(0, maxDisplay);

  if (display.length === 0) return null;

  return (
    <section className="section gallery-section" data-section-type="gallery">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="gallery-grid">
          {display.map((img) => (
            <button
              key={img.id}
              type="button"
              className="gallery-item"
              onClick={() => setLightboxImage(img.url)}
            >
              <img src={img.url} alt={img.alt_text ?? ''} />
            </button>
          ))}
        </div>
        {images.length > maxDisplay && (
          <div className="section-cta">
            <Link to="/gallery" className="btn btn-primary">
              View Full Gallery
            </Link>
          </div>
        )}
      </div>
      {lightboxImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
        >
          <img src={lightboxImage} alt="Enlarged view" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
