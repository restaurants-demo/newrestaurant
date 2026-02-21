import React from 'react';
import { Link, Outlet, useParams } from 'react-router-dom';

const adminNav = [
  { path: '', label: 'Dashboard' },
  { path: 'settings', label: 'Global Settings' },
  { path: 'pages', label: 'Page Builder' },
  { path: 'sections', label: 'Section Builder' },
  { path: 'menu', label: 'Menu Management' },
  { path: 'reservations', label: 'Reservations' },
];

export function AdminLayout() {
  const { restaurantSlug } = useParams<{ restaurantSlug: string }>();
  const base = `/admin/${restaurantSlug ?? 'default'}`;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to={base} className="admin-logo">
          Admin Panel
        </Link>
        <nav className="admin-nav">
          {adminNav.map((item) => (
            <Link
              key={item.path}
              to={`${base}${item.path ? `/${item.path}` : ''}`}
              className="admin-nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link to={restaurantSlug && restaurantSlug !== 'default' ? `/${restaurantSlug}` : '/'} className="admin-back">
          View Site
        </Link>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
