import { supabase } from './supabase';
import type { ThemeSettings } from '@/types/database';

export async function getThemeSettings(
  restaurantId: string
): Promise<ThemeSettings | null> {
  const { data, error } = await supabase
    .from('theme_settings')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .single();

  if (error) return null;
  return data as ThemeSettings;
}

export async function upsertThemeSettings(
  restaurantId: string,
  settings: Partial<Omit<ThemeSettings, 'id' | 'restaurant_id' | 'created_at' | 'updated_at'>>
): Promise<ThemeSettings | null> {
  const { data, error } = await supabase
    .from('theme_settings')
    .upsert(
      { restaurant_id: restaurantId, ...settings, updated_at: new Date().toISOString() },
      { onConflict: 'restaurant_id' }
    )
    .select()
    .single();

  if (error) return null;
  return data as ThemeSettings;
}
