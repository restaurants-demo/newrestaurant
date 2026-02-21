import React from 'react';
import { Link } from 'react-router-dom';
import type { Section } from '@/types/database';

interface ReservationSectionProps {
  section: Section;
}

export function ReservationSection({ section }: ReservationSectionProps) {
  const content = section.content as Record<string, string>;
  const title = content.title ?? 'Reserve a Table';
  const subtitle = content.subtitle ?? 'Book your dining experience with us';

  return (
    <section className="section reservation-section" data-section-type="reservation">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <p className="reservation-subtitle">{subtitle}</p>
        <Link to="/contact" className="btn btn-secondary">
          Reserve Now
        </Link>
      </div>
    </section>
  );
}
