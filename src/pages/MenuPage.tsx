import React, { useState } from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { getMenuCategories, getMenuItems } from '@/services/menu.service';
import { useQuery } from '@/hooks/useQuery';

export function MenuPage() {
  const { restaurantId } = useRestaurant();
  const [categories] = useQuery(
    () => (restaurantId ? getMenuCategories(restaurantId) : Promise.resolve([])),
    [restaurantId]
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [items] = useQuery(
    () =>
      restaurantId
        ? getMenuItems(restaurantId, selectedCategoryId ?? undefined)
        : Promise.resolve([]),
    [restaurantId, selectedCategoryId]
  );

  return (
    <div className="menu-page">
      <section className="section">
        <div className="container">
          <h1 className="section-title">Our Menu</h1>
          {categories && categories.length > 0 && (
            <div className="menu-categories">
              <button
                type="button"
                className={`menu-category-btn ${selectedCategoryId === null ? 'active' : ''}`}
                onClick={() => setSelectedCategoryId(null)}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`menu-category-btn ${selectedCategoryId === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategoryId(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
          <div className="menu-items-grid">
            {(items ?? []).map((item) => (
              <div key={item.id} className="menu-item-card">
                {item.image_url && (
                  <div className="menu-item-image">
                    <img src={item.image_url} alt={item.name} />
                    {item.is_featured && <span className="menu-badge">Featured</span>}
                  </div>
                )}
                <div className="menu-item-content">
                  <div className="menu-item-header">
                    <h3>{item.name}</h3>
                    <span className="menu-item-price">${Number(item.price).toFixed(2)}</span>
                  </div>
                  {item.description && <p>{item.description}</p>}
                </div>
              </div>
            ))}
          </div>
          {(items ?? []).length === 0 && (
            <p className="menu-empty">No menu items available.</p>
          )}
        </div>
      </section>
    </div>
  );
}
