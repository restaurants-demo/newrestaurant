import React, { useState } from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { getAllPages } from '@/services/page.service';
import { supabase } from '@/services/supabase';
import { useQuery } from '@/hooks/useQuery';
import type { Page } from '@/types/database';

export function PagesManager() {
  const { restaurantId } = useRestaurant();
  const [pages, , , refetch] = useQuery(
    () => (restaurantId ? getAllPages(restaurantId) : Promise.resolve([])),
    [restaurantId]
  );
  const [editing, setEditing] = useState<Page | null>(null);
  const [form, setForm] = useState({ title: '', slug: '', meta_title: '', meta_description: '', is_homepage: false });

  const handleCreate = async () => {
    if (!restaurantId) return;
    const slug = form.slug || form.title.toLowerCase().replace(/\s+/g, '-');
    await supabase.from('pages').insert({
      restaurant_id: restaurantId,
      title: form.title,
      slug,
      meta_title: form.meta_title || null,
      meta_description: form.meta_description || null,
      is_homepage: form.is_homepage,
    });
    setForm({ title: '', slug: '', meta_title: '', meta_description: '', is_homepage: false });
    refetch();
  };

  const handleSetHomepage = async (pageId: string) => {
    if (!restaurantId) return;
    await supabase.from('pages').update({ is_homepage: false }).eq('restaurant_id', restaurantId);
    await supabase.from('pages').update({ is_homepage: true }).eq('id', pageId);
    refetch();
  };

  const handleDelete = async (pageId: string) => {
    await supabase.from('pages').delete().eq('id', pageId);
    refetch();
  };

  return (
    <div className="admin-pages">
      <h1>Page Builder</h1>
      <div className="admin-form-section">
        <h2>Add Page</h2>
        <div className="admin-form-row">
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
          />
          <input
            placeholder="Slug"
            value={form.slug}
            onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
          />
          <label>
            <input
              type="checkbox"
              checked={form.is_homepage}
              onChange={(e) => setForm((f) => ({ ...f, is_homepage: e.target.checked }))}
            />
            Homepage
          </label>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleCreate}>
          Add Page
        </button>
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Slug</th>
            <th>Homepage</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {(pages ?? []).map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.slug}</td>
              <td>{p.is_homepage ? 'Yes' : ''}</td>
              <td>
                {!p.is_homepage && (
                  <button type="button" className="btn btn-sm" onClick={() => handleSetHomepage(p.id)}>
                    Set Home
                  </button>
                )}
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDelete(p.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
