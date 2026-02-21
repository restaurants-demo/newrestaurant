import React from 'react';
import { Link } from 'react-router-dom';
import type { MenuItem } from '@/types/database';

interface MenuSectionProps {
  title?: string;
  items: MenuItem[];
  showAllLink?: boolean;
}

export function MenuSection({ title = 'Our Menu', items, showAllLink = true }: MenuSectionProps) {
  return (
    <section className="section menu-section" data-section-type="menu">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="menu-grid">
          {items.map((item) => (
            <div key={item.id} className="menu-card">
              {item.image_url && (
                <div className="menu-card-image">
                  <img src={item.image_url} alt={item.name} />
                  {item.is_featured && <span className="menu-badge">Featured</span>}
                </div>
              )}
              <div className="menu-card-content">
                <div className="menu-card-header">
                  <h3 className="menu-card-title">{item.name}</h3>
                  <span className="menu-card-price">${Number(item.price).toFixed(2)}</span>
                </div>
                {item.description && <p className="menu-card-desc">{item.description}</p>}
              </div>
            </div>
          ))}
        </div>
        {showAllLink && (
          <div className="section-cta">
            <Link to="/menu" className="btn btn-primary">
              View Full Menu
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
