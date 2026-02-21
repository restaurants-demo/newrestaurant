import React, { useState } from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { getMenuCategories, getMenuItems } from '@/services/menu.service';
import { supabase } from '@/services/supabase';
import { useQuery } from '@/hooks/useQuery';
import type { MenuCategory, MenuItem } from '@/types/database';

export function MenuManager() {
  const { restaurantId } = useRestaurant();
  const [categories] = useQuery(
    () => (restaurantId ? getMenuCategories(restaurantId) : Promise.resolve([])),
    [restaurantId]
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  const [items] = useQuery(
    () =>
      restaurantId
        ? (selectedCategoryId
            ? supabase
                .from('menu_items')
                .select('*')
                .eq('restaurant_id', restaurantId)
                .eq('category_id', selectedCategoryId)
                .order('order_index')
            : supabase
                .from('menu_items')
                .select('*')
                .eq('restaurant_id', restaurantId)
                .order('order_index')
          ).then(({ data }) => (data ?? []) as MenuItem[])
        : Promise.resolve([]),
    [restaurantId, selectedCategoryId, refresh]
  );
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category_id: '',
    is_featured: false,
    is_available: true,
  });

  const handleAddItem = async () => {
    if (!restaurantId || !selectedCategoryId) return;
    await supabase.from('menu_items').insert({
      restaurant_id: restaurantId,
      category_id: selectedCategoryId,
      name: form.name,
      description: form.description || null,
      price: parseFloat(form.price) || 0,
      is_featured: form.is_featured,
      is_available: form.is_available,
    });
    setForm({ name: '', description: '', price: '', category_id: selectedCategoryId ?? '', is_featured: false, is_available: true });
    setRefresh((r) => r + 1);
  };

  const handleToggleFeatured = async (item: MenuItem) => {
    await supabase.from('menu_items').update({ is_featured: !item.is_featured }).eq('id', item.id);
    setRefresh((r) => r + 1);
  };

  const handleToggleAvailable = async (item: MenuItem) => {
    await supabase.from('menu_items').update({ is_available: !item.is_available }).eq('id', item.id);
    setRefresh((r) => r + 1);
  };

  const handleDeleteItem = async (id: string) => {
    await supabase.from('menu_items').delete().eq('id', id);
    setRefresh((r) => r + 1);
  };

  const handleAddCategory = async () => {
    if (!restaurantId) return;
    const name = prompt('Category name:') ?? '';
    if (!name) return;
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    await supabase.from('menu_categories').insert({
      restaurant_id: restaurantId,
      name,
      slug,
      order_index: (categories?.length ?? 0),
    });
    setRefresh((r) => r + 1);
  };

  return (
    <div className="admin-menu">
      <h1>Menu Management</h1>
      <div className="admin-form-section">
        <h2>Categories</h2>
        <div className="admin-categories">
          <button type="button" className="btn btn-primary" onClick={handleAddCategory}>
            Add Category
          </button>
          {(categories ?? []).map((c) => (
            <button
              key={c.id}
              type="button"
              className={`btn ${selectedCategoryId === c.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedCategoryId(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      {selectedCategoryId && (
        <div className="admin-form-section">
          <h2>Add Item</h2>
          <div className="admin-form-row">
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <input
              placeholder="Price"
              type="number"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
            />
          </div>
          <div className="admin-form-row">
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </div>
          <div className="admin-form-row">
            <label>
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm((f) => ({ ...f, is_featured: e.target.checked }))}
              />
              Featured
            </label>
            <label>
              <input
                type="checkbox"
                checked={form.is_available}
                onChange={(e) => setForm((f) => ({ ...f, is_available: e.target.checked }))}
              />
              Available
            </label>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setForm((f) => ({ ...f, category_id: selectedCategoryId ?? '' }));
              handleAddItem();
            }}
          >
            Add Item
          </button>
        </div>
      )}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Featured</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {(items ?? []).map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>${Number(item.price).toFixed(2)}</td>
              <td>
                <button type="button" onClick={() => handleToggleFeatured(item)}>
                  {item.is_featured ? 'Yes' : 'No'}
                </button>
              </td>
              <td>
                <button type="button" onClick={() => handleToggleAvailable(item)}>
                  {item.is_available ? 'Yes' : 'No'}
                </button>
              </td>
              <td>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleDeleteItem(item.id)}>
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
