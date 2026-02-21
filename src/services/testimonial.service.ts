import { supabase } from './supabase';
import type { Testimonial } from '@/types/database';

export async function getTestimonials(restaurantId: string): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('restaurant_id', restaurantId)
    .eq('is_visible', true)
    .order('order_index')
    .limit(6);

  if (error) return [];
  return (data ?? []) as Testimonial[];
}
