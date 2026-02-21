import React from 'react';
import { SectionRenderer } from '@/components/SectionRenderer';
import { getPageSections, getHomepage } from '@/services/page.service';
import { getFeaturedMenuItems } from '@/services/menu.service';
import { getTestimonials } from '@/services/testimonial.service';
import { getGalleryImages } from '@/services/gallery.service';
import { getGlobalSettings } from '@/services/globalSettings.service';
import { useRestaurant } from '@/context/RestaurantContext';
import { useQuery } from '@/hooks/useQuery';

export function HomePage() {
  const { restaurantId } = useRestaurant();
  const [homepage] = useQuery(
    () => (restaurantId ? getHomepage(restaurantId) : Promise.resolve(null)),
    [restaurantId]
  );
  const [sections] = useQuery(
    () => (homepage?.id ? getPageSections(homepage.id) : Promise.resolve([])),
    [homepage?.id]
  );
  const [featuredItems] = useQuery(
    () => (restaurantId ? getFeaturedMenuItems(restaurantId) : Promise.resolve([])),
    [restaurantId]
  );
  const [testimonials] = useQuery(
    () => (restaurantId ? getTestimonials(restaurantId) : Promise.resolve([])),
    [restaurantId]
  );
  const [galleryImages] = useQuery(
    () => (restaurantId ? getGalleryImages(restaurantId) : Promise.resolve([])),
    [restaurantId]
  );
  const [globalSettings] = useQuery(
    () => (restaurantId ? getGlobalSettings(restaurantId) : Promise.resolve(null)),
    [restaurantId]
  );

  const restaurant = useRestaurant().restaurant;
  const tagline = globalSettings?.tagline ?? undefined;

  if (!restaurant) {
    return (
      <div className="container section">
        <p>Restaurant not found.</p>
      </div>
    );
  }

  return (
    <SectionRenderer
      sections={sections ?? []}
      restaurantName={restaurant.name}
      tagline={tagline}
      featuredItems={featuredItems ?? []}
      testimonials={testimonials ?? []}
      galleryImages={galleryImages ?? []}
      globalSettings={globalSettings ?? null}
    />
  );
}
