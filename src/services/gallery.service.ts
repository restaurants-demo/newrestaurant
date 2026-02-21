import { supabase } from './supabase';
import type { GalleryImage } from '@/types/database';

export async function getGalleryImages(restaurantId: string): Promise<GalleryImage[]> {
  const { data, error } = await supabase
    .from('gallery_images')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .order('order_index');

  if (error) return [];
  return (data ?? []) as GalleryImage[];
}
