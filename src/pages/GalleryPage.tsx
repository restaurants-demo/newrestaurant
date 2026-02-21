import React, { useState } from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { getGalleryImages } from '@/services/gallery.service';
import { useQuery } from '@/hooks/useQuery';

export function GalleryPage() {
  const { restaurantId } = useRestaurant();
  const [images] = useQuery(
    () => (restaurantId ? getGalleryImages(restaurantId) : Promise.resolve([])),
    [restaurantId]
  );
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const galleryImages = images ?? [];

  return (
    <div className="gallery-page">
      <section className="section">
        <div className="container">
          <h1 className="section-title">Gallery</h1>
          {galleryImages.length === 0 ? (
            <p>No images in the gallery yet.</p>
          ) : (
            <div className="gallery-page-grid">
              {galleryImages.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  className="gallery-page-item"
                  onClick={() => setLightboxUrl(img.url)}
                >
                  <img src={img.url} alt={img.alt_text ?? ''} />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
      {lightboxUrl && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxUrl(null)}
        >
          <img src={lightboxUrl} alt="Enlarged" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
