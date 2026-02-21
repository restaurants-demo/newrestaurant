import React from 'react';
import { Link } from 'react-router-dom';
import type { HeroContent, Section } from '@/types/database';

interface HeroSectionProps {
  section: Section;
  restaurantName: string;
  tagline?: string;
}

export function HeroSection({ section, restaurantName, tagline }: HeroSectionProps) {
  const content = section.content as HeroContent;
  const headline = content.headline ?? restaurantName;
  const subheadline = content.subheadline ?? tagline ?? '';
  const ctaPrimary = content.cta_primary_text ?? 'Reserve Table';
  const ctaPrimaryLink = content.cta_primary_link ?? '/contact';
  const ctaSecondary = content.cta_secondary_text ?? 'View Menu';
  const ctaSecondaryLink = content.cta_secondary_link ?? '/menu';

  return (
    <section className="hero" data-section-type="hero">
      <div className="hero-bg" style={{ backgroundImage: content.background_image ? `url(${content.background_image})` : undefined }} />
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-tagline">{subheadline}</p>
          <h1 className="hero-title">{headline}</h1>
          <div className="hero-cta">
            <Link to={ctaPrimaryLink} className="btn btn-secondary">
              {ctaPrimary}
            </Link>
            <Link to={ctaSecondaryLink} className="btn btn-primary">
              {ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
