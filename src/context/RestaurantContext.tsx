import React, { createContext, useContext, useEffect, useState } from 'react';
import { getRestaurantBySlug } from '@/services/restaurant.service';
import type { Restaurant } from '@/types/database';

interface RestaurantContextValue {
  restaurant: Restaurant | null;
  restaurantId: string | null;
  slug: string | null;
  setSlug: (s: string | null) => void;
  isLoading: boolean;
}

const RestaurantContext = createContext<RestaurantContextValue | null>(null);

export function RestaurantProvider({
  children,
  initialSlug = 'default',
}: {
  children: React.ReactNode;
  initialSlug?: string;
}) {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [slug, setSlug] = useState<string | null>(initialSlug);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setSlug(initialSlug ?? 'default');
  }, [initialSlug]);

  useEffect(() => {
    if (!slug) {
      setRestaurant(null);
      setIsLoading(false);
      return;
    }
    let cancelled = false;
    getRestaurantBySlug(slug).then((r) => {
      if (!cancelled) {
        setRestaurant(r);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const value: RestaurantContextValue = {
    restaurant,
    restaurantId: restaurant?.id ?? null,
    slug,
    setSlug,
    isLoading,
  };

  return (
    <RestaurantContext.Provider value={value}>{children}</RestaurantContext.Provider>
  );
}

export function useRestaurant(): RestaurantContextValue {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error('useRestaurant must be used within RestaurantProvider');
  }
  return ctx;
}
