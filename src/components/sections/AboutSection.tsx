import React from 'react';
import { Link } from 'react-router-dom';
import type { Section, SectionContent } from '@/types/database';

interface AboutSectionProps {
  section: Section;
}

export function AboutSection({ section }: AboutSectionProps) {
  const content = section.content as SectionContent & {
    title?: string;
    body?: string;
    cta_text?: string;
    cta_link?: string;
    image_url?: string;
  };
  const title = content.title ?? 'About Us';
  const body = content.body ?? '';
  const ctaText = content.cta_text ?? 'Learn More';

  return (
    <section className="section about-section" data-section-type="about">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="about-grid">
          {content.image_url && (
            <div className="about-image">
              <img src={content.image_url} alt={title} />
            </div>
          )}
          <div className="about-text">
            <p className="about-body">{body}</p>
            {(content.cta_link ?? '/about') && (
              <Link to={content.cta_link ?? '/about'} className="btn btn-primary">
                {ctaText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
