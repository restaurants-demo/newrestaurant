import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getThemeSettings } from '@/services/theme.service';
import type { ThemeSettings } from '@/types/database';

interface ThemeState {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  fontFamily: string;
  buttonStyle: string;
  borderRadius: string;
  logoUrl: string | null;
  faviconUrl: string | null;
}

const defaultTheme: ThemeState = {
  primaryColor: '#d4af37',
  secondaryColor: '#c41e3a',
  backgroundColor: '#0a0a0a',
  fontFamily: 'Inter, system-ui, sans-serif',
  buttonStyle: 'rounded',
  borderRadius: '8px',
  logoUrl: null,
  faviconUrl: null,
};

interface ThemeContextValue {
  theme: ThemeState;
  isLoading: boolean;
  setThemeFromDb: (restaurantId: string) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function themeToState(ts: ThemeSettings | null): ThemeState {
  if (!ts) return defaultTheme;
  return {
    primaryColor: ts.primary_color ?? defaultTheme.primaryColor,
    secondaryColor: ts.secondary_color ?? defaultTheme.secondaryColor,
    backgroundColor: ts.background_color ?? defaultTheme.backgroundColor,
    fontFamily: ts.font_family ?? defaultTheme.fontFamily,
    buttonStyle: ts.button_style ?? defaultTheme.buttonStyle,
    borderRadius: ts.border_radius ?? defaultTheme.borderRadius,
    logoUrl: ts.logo_url ?? null,
    faviconUrl: ts.favicon_url ?? null,
  };
}

function applyThemeVariables(theme: ThemeState): void {
  const root = document.documentElement;
  root.style.setProperty('--color-primary', theme.primaryColor);
  root.style.setProperty('--color-secondary', theme.secondaryColor);
  root.style.setProperty('--color-background', theme.backgroundColor);
  root.style.setProperty('--font-family', theme.fontFamily);
  root.style.setProperty('--button-style', theme.buttonStyle);
  root.style.setProperty('--border-radius', theme.borderRadius);
}

export function ThemeProvider({
  children,
  restaurantId,
}: {
  children: React.ReactNode;
  restaurantId: string | null;
}) {
  const [theme, setTheme] = useState<ThemeState>(defaultTheme);
  const [isLoading, setIsLoading] = useState(true);

  const setThemeFromDb = async (rid: string) => {
    setIsLoading(true);
    const settings = await getThemeSettings(rid);
    const next = themeToState(settings);
    setTheme(next);
    applyThemeVariables(next);
    setIsLoading(false);
  };

  useEffect(() => {
    if (restaurantId) {
      setThemeFromDb(restaurantId);
    } else {
      applyThemeVariables(defaultTheme);
      setTheme(defaultTheme);
      setIsLoading(false);
    }
  }, [restaurantId]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, isLoading, setThemeFromDb }),
    [theme, isLoading]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
