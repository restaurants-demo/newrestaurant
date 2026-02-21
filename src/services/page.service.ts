import { supabase } from './supabase';
import type { Page, Section } from '@/types/database';

export async function getHomepage(restaurantId: string): Promise<Page | null> {
  const { data, error } = await supabase
    .from('pages')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .eq('is_homepage', true)
    .single();

  if (error) return null;
  return data as Page;
}

export async function getPageBySlug(
  restaurantId: string,
  slug: string
): Promise<Page | null> {
  const { data, error } = await supabase
    .from('pages')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .eq('slug', slug)
    .single();

  if (error) return null;
  return data as Page;
}

export async function getPageSections(pageId: string): Promise<Section[]> {
  const { data, error } = await supabase
    .from('sections')
    .select('*')
    .eq('page_id', pageId)
    .eq('is_visible', true)
    .order('order_index');

  if (error) return [];
  return (data ?? []) as Section[];
}

export async function getAllPages(restaurantId: string): Promise<Page[]> {
  const { data, error } = await supabase
    .from('pages')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .order('slug');

  if (error) return [];
  return (data ?? []) as Page[];
}
