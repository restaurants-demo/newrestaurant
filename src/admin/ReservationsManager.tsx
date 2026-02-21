import React from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { supabase } from '@/services/supabase';
import { useQuery } from '@/hooks/useQuery';
import { format } from 'date-fns';
import type { Reservation } from '@/types/database';

export function ReservationsManager() {
  const { restaurantId } = useRestaurant();
  const [reservations] = useQuery(
    () =>
      restaurantId
        ? supabase
            .from('reservations')
            .select('*')
            .eq('restaurant_id', restaurantId)
            .order('reservation_date', { ascending: false })
            .order('reservation_time', { ascending: false })
            .then(({ data }) => (data ?? []) as Reservation[])
        : Promise.resolve([]),
    [restaurantId]
  );

  const handleStatus = async (id: string, status: 'approved' | 'rejected') => {
    await supabase.from('reservations').update({ status }).eq('id', id);
  };

  return (
    <div className="admin-reservations">
      <h1>Reservations</h1>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Name</th>
            <th>Party</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {(reservations ?? []).map((r) => (
            <tr key={r.id}>
              <td>{format(new Date(r.reservation_date), 'MMM d, yyyy')}</td>
              <td>{r.reservation_time}</td>
              <td>{r.customer_name}</td>
              <td>{r.party_size}</td>
              <td>{r.status}</td>
              <td>
                {r.status === 'pending' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleStatus(r.id, 'approved')}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleStatus(r.id, 'rejected')}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
