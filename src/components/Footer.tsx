import React from 'react';
import { Link } from 'react-router-dom';
import { useRestaurant } from '@/context/RestaurantContext';
import { getGlobalSettings } from '@/services/globalSettings.service';
import { useQuery } from '@/hooks/useQuery';

function getBasePath(slug: string | null): string {
  if (!slug || slug === 'default') return '';
  return `/${slug}`;
}

export function Footer() {
  const { restaurant, slug } = useRestaurant();
  const base = getBasePath(slug);
  const [settings] = useQuery(
    () => (restaurant?.id ? getGlobalSettings(restaurant.id) : Promise.resolve(null)),
    [restaurant?.id]
  );
  const social = settings?.social_links ?? {};

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to={base || '/'}>{restaurant?.name ?? 'Restaurant'}</Link>
            {settings?.tagline && (
              <p className="footer-tagline">{settings.tagline}</p>
            )}
          </div>
          <div className="footer-links">
            <Link to={`${base}/about`}>About</Link>
            <Link to={`${base}/menu`}>Menu</Link>
            <Link to={`${base}/gallery`}>Gallery</Link>
            <Link to={`${base}/contact`}>Contact</Link>
          </div>
          <div className="footer-social">
            {social.facebook && (
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                Facebook
              </a>
            )}
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                Instagram
              </a>
            )}
            {social.twitter && (
              <a href={social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                Twitter
              </a>
            )}
          </div>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} {restaurant?.name ?? 'Restaurant'}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
