import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRestaurant } from '@/context/RestaurantContext';
import { useTheme } from '@/context/ThemeContext';

interface HeaderProps {
  slug?: string;
}

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/menu', label: 'Menu' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/contact', label: 'Contact' },
];

function getBasePath(slug: string | null): string {
  if (!slug || slug === 'default') return '';
  return `/${slug}`;
}

export function Header({ slug }: HeaderProps) {
  const { restaurant, slug: ctxSlug } = useRestaurant();
  const { theme } = useTheme();
  const base = getBasePath(slug ?? ctxSlug);
  const [menuOpen, setMenuOpen] = useState(false);

  const name = restaurant?.name ?? 'Restaurant';

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to={base || '/'} className="header-logo">
          {theme.logoUrl ? (
            <img src={theme.logoUrl} alt={name} className="header-logo-img" />
          ) : (
            <span className="header-logo-text">{name}</span>
          )}
        </Link>
        <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={`${base}${item.path}`}
              className="header-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-cta">
          <Link to={`${base}/menu`} className="btn btn-primary btn-sm">
            See Menu
          </Link>
          <Link to={`${base}/contact`} className="btn btn-secondary btn-sm">
            Reserve Table
          </Link>
        </div>
        <button
          type="button"
          className="header-menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
