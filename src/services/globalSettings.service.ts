import { supabase } from './supabase';
import type { GlobalSettings } from '@/types/database';

export async function getGlobalSettings(
  restaurantId: string
): Promise<GlobalSettings | null> {
  const { data, error } = await supabase
    .from('global_settings')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .single();

  if (error) return null;
  return data as GlobalSettings;
}

export async function upsertGlobalSettings(
  restaurantId: string,
  settings: Partial<Omit<GlobalSettings, 'id' | 'restaurant_id' | 'created_at' | 'updated_at'>>
): Promise<GlobalSettings | null> {
  const { data, error } = await supabase
    .from('global_settings')
    .upsert(
      { restaurant_id: restaurantId, ...settings, updated_at: new Date().toISOString() },
      { onConflict: 'restaurant_id' }
    )
    .select()
    .single();

  if (error) return null;
  return data as GlobalSettings;
}
