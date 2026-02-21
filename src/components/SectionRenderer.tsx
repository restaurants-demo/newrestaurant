import React from 'react';
import {
  HeroSection,
  AboutSection,
  MenuSection,
  TestimonialsSection,
  ContactSection,
  ReservationSection,
  GallerySection,
} from './sections';
import type { Section } from '@/types/database';
import type { MenuItem } from '@/types/database';
import type { Testimonial } from '@/types/database';
import type { GalleryImage } from '@/types/database';
import type { GlobalSettings } from '@/types/database';

interface SectionRendererProps {
  sections: Section[];
  restaurantName: string;
  tagline?: string;
  featuredItems?: MenuItem[];
  testimonials?: Testimonial[];
  galleryImages?: GalleryImage[];
  globalSettings?: GlobalSettings | null;
}

export function SectionRenderer({
  sections,
  restaurantName,
  tagline,
  featuredItems = [],
  testimonials = [],
  galleryImages = [],
  globalSettings = null,
}: SectionRendererProps) {
  const sorted = [...sections].sort((a, b) => a.order_index - b.order_index);

  return (
    <>
      {sorted.map((section) => {
        switch (section.section_type) {
          case 'hero':
            return (
              <HeroSection
                key={section.id}
                section={section}
                restaurantName={restaurantName}
                tagline={tagline}
              />
            );
          case 'about':
            return <AboutSection key={section.id} section={section} />;
          case 'menu':
            return (
              <MenuSection
                key={section.id}
                items={featuredItems}
                showAllLink={true}
              />
            );
          case 'testimonials':
            return (
              <TestimonialsSection key={section.id} testimonials={testimonials} />
            );
          case 'contact':
            return (
              <ContactSection key={section.id} globalSettings={globalSettings} />
            );
          case 'reservation':
            return <ReservationSection key={section.id} section={section} />;
          case 'gallery':
            return (
              <GallerySection
                key={section.id}
                images={galleryImages}
                maxDisplay={6}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
