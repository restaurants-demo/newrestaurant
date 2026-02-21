import React, { useState } from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { supabase } from '@/services/supabase';

export function ReservationForm() {
  const { restaurantId } = useRestaurant();
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    party_size: 2,
    reservation_date: '',
    reservation_time: '',
    special_requests: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!restaurantId) return;
    await supabase.from('reservations').insert({
      restaurant_id: restaurantId,
      ...form,
      party_size: Number(form.party_size),
    });
    setSubmitted(true);
  };

  if (submitted) {
    return <p className="reservation-success">Thank you! Your reservation request has been submitted.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="reservation-form">
      <div className="reservation-form-row">
        <label htmlFor="res-name">Name</label>
        <input
          id="res-name"
          type="text"
          required
          value={form.customer_name}
          onChange={(e) => setForm((f) => ({ ...f, customer_name: e.target.value }))}
        />
      </div>
      <div className="reservation-form-row">
        <label htmlFor="res-email">Email</label>
        <input
          id="res-email"
          type="email"
          required
          value={form.customer_email}
          onChange={(e) => setForm((f) => ({ ...f, customer_email: e.target.value }))}
        />
      </div>
      <div className="reservation-form-row">
        <label htmlFor="res-phone">Phone</label>
        <input
          id="res-phone"
          type="tel"
          value={form.customer_phone}
          onChange={(e) => setForm((f) => ({ ...f, customer_phone: e.target.value }))}
        />
      </div>
      <div className="reservation-form-row">
        <label htmlFor="res-party">Party Size</label>
        <input
          id="res-party"
          type="number"
          min={1}
          max={20}
          value={form.party_size}
          onChange={(e) => setForm((f) => ({ ...f, party_size: parseInt(e.target.value, 10) || 1 }))}
        />
      </div>
      <div className="reservation-form-row">
        <label htmlFor="res-date">Date</label>
        <input
          id="res-date"
          type="date"
          required
          value={form.reservation_date}
          onChange={(e) => setForm((f) => ({ ...f, reservation_date: e.target.value }))}
        />
      </div>
      <div className="reservation-form-row">
        <label htmlFor="res-time">Time</label>
        <input
          id="res-time"
          type="time"
          required
          value={form.reservation_time}
          onChange={(e) => setForm((f) => ({ ...f, reservation_time: e.target.value }))}
        />
      </div>
      <div className="reservation-form-row">
        <label htmlFor="res-requests">Special Requests</label>
        <textarea
          id="res-requests"
          rows={3}
          value={form.special_requests}
          onChange={(e) => setForm((f) => ({ ...f, special_requests: e.target.value }))}
        />
      </div>
      <button type="submit" className="btn btn-secondary">
        Request Reservation
      </button>
    </form>
  );
}
