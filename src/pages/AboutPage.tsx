import React from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { getPageBySlug, getPageSections } from '@/services/page.service';
import { getGlobalSettings } from '@/services/globalSettings.service';
import { useQuery } from '@/hooks/useQuery';
import { SectionRenderer } from '@/components/SectionRenderer';

export function AboutPage() {
  const { restaurantId, restaurant } = useRestaurant();
  const [page] = useQuery(
    () => (restaurantId ? getPageBySlug(restaurantId, 'about') : Promise.resolve(null)),
    [restaurantId]
  );
  const [sections] = useQuery(
    () => (page?.id ? getPageSections(page.id) : Promise.resolve([])),
    [page?.id]
  );
  const [globalSettings] = useQuery(
    () => (restaurantId ? getGlobalSettings(restaurantId) : Promise.resolve(null)),
    [restaurantId]
  );

  const tagline = globalSettings?.tagline ?? undefined;

  if (!restaurant) {
    return (
      <div className="container section">
        <p>Restaurant not found.</p>
      </div>
    );
  }

  return (
    <div className="about-page">
      <SectionRenderer
        sections={sections ?? []}
        restaurantName={restaurant.name}
        tagline={tagline}
        globalSettings={globalSettings ?? null}
      />
    </div>
  );
}
