import React from 'react';
import type { Testimonial } from '@/types/database';

interface TestimonialsSectionProps {
  title?: string;
  testimonials: Testimonial[];
}

export function TestimonialsSection({
  title = 'What Our Guests Say',
  testimonials,
}: TestimonialsSectionProps) {
  if (testimonials.length === 0) return null;

  return (
    <section className="section testimonials-section" data-section-type="testimonials">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <blockquote key={t.id} className="testimonial-card">
              {t.rating != null && (
                <div className="testimonial-rating" aria-label={`${t.rating} stars`}>
                  {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
                </div>
              )}
              <p className="testimonial-content">"{t.content}"</p>
              <footer className="testimonial-author">
                {t.avatar_url ? (
                  <img src={t.avatar_url} alt="" className="testimonial-avatar" />
                ) : null}
                <cite>{t.author_name}</cite>
                {t.author_role && <span className="testimonial-role"> — {t.author_role}</span>}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
