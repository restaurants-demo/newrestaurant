import { supabase } from './supabase';
import type { MenuCategory, MenuItem } from '@/types/database';

export async function getMenuCategories(restaurantId: string): Promise<MenuCategory[]> {
  const { data, error } = await supabase
    .from('menu_categories')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .order('order_index');

  if (error) return [];
  return (data ?? []) as MenuCategory[];
}

export async function getMenuItems(
  restaurantId: string,
  categoryId?: string
): Promise<MenuItem[]> {
  let query = supabase
    .from('menu_items')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .eq('is_available', true)
    .order('order_index');

  if (categoryId) {
    query = query.eq('category_id', categoryId);
  }

  const { data, error } = await query;

  if (error) return [];
  return (data ?? []) as MenuItem[];
}

export async function getFeaturedMenuItems(restaurantId: string): Promise<MenuItem[]> {
  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .eq('is_featured', true)
    .eq('is_available', true)
    .order('order_index')
    .limit(8);

  if (error) return [];
  return (data ?? []) as MenuItem[];
}
