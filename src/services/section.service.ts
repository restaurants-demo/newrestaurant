import { supabase } from './supabase';
import type { Section } from '@/types/database';

export async function getSections(pageId: string): Promise<Section[]> {
  const { data, error } = await supabase
    .from('sections')
    .select('*')
    .eq('page_id', pageId)
    .order('order_index');

  if (error) return [];
  return (data ?? []) as Section[];
}

export async function createSection(
  pageId: string,
  sectionType: Section['section_type'],
  orderIndex: number,
  content: Record<string, unknown> = {}
): Promise<Section | null> {
  const { data, error } = await supabase
    .from('sections')
    .insert({ page_id: pageId, section_type: sectionType, order_index: orderIndex, content })
    .select()
    .single();

  if (error) return null;
  return data as Section;
}

export async function updateSection(
  id: string,
  updates: { content?: Record<string, unknown>; is_visible?: boolean; order_index?: number }
): Promise<Section | null> {
  const { data, error } = await supabase
    .from('sections')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) return null;
  return data as Section;
}

export async function deleteSection(id: string): Promise<boolean> {
  const { error } = await supabase.from('sections').delete().eq('id', id);
  return !error;
}
