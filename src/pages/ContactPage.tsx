import React, { useState } from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { ReservationForm } from '@/components/ReservationForm';
import { getGlobalSettings } from '@/services/globalSettings.service';
import { supabase } from '@/services/supabase';
import { useQuery } from '@/hooks/useQuery';

export function ContactPage() {
  const { restaurantId } = useRestaurant();
  const [settings] = useQuery(
    () => (restaurantId ? getGlobalSettings(restaurantId) : Promise.resolve(null)),
    [restaurantId]
  );
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!restaurantId) return;
    await supabase.from('contact_submissions').insert({
      restaurant_id: restaurantId,
      name: formState.name,
      email: formState.email,
      message: formState.message,
    });
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  const hours = settings?.opening_hours ?? {};
  const hoursEntries = Object.entries(hours);

  return (
    <div className="contact-page">
      <section className="section">
        <div className="container">
          <h1 className="section-title">Contact Us</h1>
          <div className="contact-page-grid">
            <div className="contact-page-form">
              <h2>Reserve a Table</h2>
              <ReservationForm />
              <h2 className="contact-form-divider">Send a Message</h2>
              {submitted ? (
                <p className="contact-success">Thank you! Your message has been sent.</p>
              ) : (
                <form onSubmit={handleSubmit}>
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  />
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  />
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  />
                  <button type="submit" className="btn btn-primary">
                    Send
                  </button>
                </form>
              )}
            </div>
            <div className="contact-page-info">
              {settings?.address && (
                <div>
                  <h3>Address</h3>
                  <p>{settings.address}</p>
                </div>
              )}
              {settings?.phone && (
                <div>
                  <h3>Phone</h3>
                  <p>{settings.phone}</p>
                </div>
              )}
              {settings?.email && (
                <div>
                  <h3>Email</h3>
                  <p>{settings.email}</p>
                </div>
              )}
              {hoursEntries.length > 0 && (
                <div>
                  <h3>Opening Hours</h3>
                  <table className="hours-table">
                    <tbody>
                      {hoursEntries.map(([day, config]) => (
                        <tr key={day}>
                          <td>{day}</td>
                          <td>
                            {config && typeof config === 'object' && 'closed' in config && config.closed
                              ? 'Closed'
                              : config && typeof config === 'object' && 'open' in config
                                ? `${(config as { open: string }).open} - ${(config as { close: string }).close}`
                                : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {settings?.delivery_zones && settings.delivery_zones.length > 0 && (
                <div>
                  <h3>Delivery</h3>
                  {settings.delivery_zones.map((z) => (
                    <p key={z.name}>
                      {z.name}: Min ${z.min_order}, Fee ${z.fee}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
          {settings?.google_map_embed && (
            <div
              className="contact-page-map"
              dangerouslySetInnerHTML={{ __html: settings.google_map_embed }}
            />
          )}
        </div>
      </section>
    </div>
  );
}
