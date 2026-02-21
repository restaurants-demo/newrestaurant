import React from 'react';
import { useRestaurant } from './RestaurantContext';
import { ThemeProvider } from './ThemeContext';

export function ThemeProviderWrapper({ children }: { children: React.ReactNode }) {
  const { restaurantId } = useRestaurant();
  return <ThemeProvider restaurantId={restaurantId}>{children}</ThemeProvider>;
}
