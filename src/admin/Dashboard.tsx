import React from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { supabase } from '@/services/supabase';
import { useQuery } from '@/hooks/useQuery';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const { restaurantId } = useRestaurant();
  const [reservations] = useQuery(
    () =>
      restaurantId
        ? supabase
            .from('reservations')
            .select('*')
            .eq('restaurant_id', restaurantId)
            .then(({ data }) => data ?? [])
        : Promise.resolve([]),
    [restaurantId]
  );
  const [orders] = useQuery(
    () =>
      restaurantId
        ? supabase
            .from('orders')
            .select('*')
            .eq('restaurant_id', restaurantId)
            .then(({ data }) => data ?? [])
        : Promise.resolve([]),
    [restaurantId]
  );

  const totalReservations = reservations?.length ?? 0;
  const pendingReservations = reservations?.filter((r) => r.status === 'pending').length ?? 0;
  const totalRevenue = orders?.reduce((sum, o) => sum + Number(o.total_amount), 0) ?? 0;
  const totalOrders = orders?.length ?? 0;

  const chartData = (orders ?? []).slice(0, 7).map((o) => ({
    date: new Date(o.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    amount: Number(o.total_amount),
  }));

  return (
    <div className="admin-dashboard">
      <h1>Dashboard</h1>
      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Reservations</h3>
          <p className="admin-stat-value">{totalReservations}</p>
        </div>
        <div className="admin-stat-card">
          <h3>Pending Reservations</h3>
          <p className="admin-stat-value">{pendingReservations}</p>
        </div>
        <div className="admin-stat-card">
          <h3>Total Orders</h3>
          <p className="admin-stat-value">{totalOrders}</p>
        </div>
        <div className="admin-stat-card">
          <h3>Revenue</h3>
          <p className="admin-stat-value">${totalRevenue.toFixed(2)}</p>
        </div>
      </div>
      <div className="admin-chart">
        <h3>Recent Orders</h3>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="date" stroke="#888" />
              <YAxis stroke="#888" />
              <Bar dataKey="amount" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>No order data yet.</p>
        )}
      </div>
    </div>
  );
}
