import React from 'react';
import { Link } from 'react-router-dom';
import type { GlobalSettings } from '@/types/database';

interface ContactSectionProps {
  title?: string;
  globalSettings: GlobalSettings | null;
}

export function ContactSection({
  title = 'Contact Us',
  globalSettings,
}: ContactSectionProps) {
  const address = globalSettings?.address ?? '';
  const phone = globalSettings?.phone ?? '';
  const email = globalSettings?.email ?? '';

  return (
    <section className="section contact-section" data-section-type="contact">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="contact-grid">
          <div className="contact-info">
            {address && <p className="contact-item">{address}</p>}
            {phone && <p className="contact-item">Phone: {phone}</p>}
            {email && <p className="contact-item">Email: {email}</p>}
            <Link to="/contact" className="btn btn-primary">
              Get in Touch
            </Link>
          </div>
          {globalSettings?.google_map_embed && (
            <div
              className="contact-map"
              dangerouslySetInnerHTML={{ __html: globalSettings.google_map_embed }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
