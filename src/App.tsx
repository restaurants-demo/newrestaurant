import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useParams } from 'react-router-dom';
import { RestaurantProvider } from '@/context/RestaurantContext';
import { ThemeProviderWrapper } from '@/context/ThemeProviderWrapper';
import { PublicLayout } from '@/layouts/PublicLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { AdminLayout } from '@/admin/AdminLayout';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { MenuPage } from '@/pages/MenuPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { ContactPage } from '@/pages/ContactPage';
import { Dashboard } from '@/admin/Dashboard';
import { Settings } from '@/admin/Settings';
import { PagesManager } from '@/admin/PagesManager';
import { MenuManager } from '@/admin/MenuManager';
import { ReservationsManager } from '@/admin/ReservationsManager';
import { SectionBuilder } from '@/admin/SectionBuilder';
import { AdminLoginPage } from '@/admin/LoginPage';

function AppContent() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Navigate to="/admin/default" replace />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/:restaurantSlug" element={<AdminRoutesWithSlug />}>
          <Route index element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
          <Route path="pages" element={<PagesManager />} />
          <Route path="sections" element={<SectionBuilder />} />
          <Route path="menu" element={<MenuManager />} />
          <Route path="reservations" element={<ReservationsManager />} />
        </Route>
        <Route path="/" element={<PublicLayoutWrapper />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function PublicLayoutWrapper() {
  return (
    <RestaurantProvider initialSlug="default">
      <ThemeProviderWrapper>
        <PublicLayout />
      </ThemeProviderWrapper>
    </RestaurantProvider>
  );
}

function AdminRoutesWithSlug() {
  const { restaurantSlug } = useParams<{ restaurantSlug: string }>();
  return (
    <RestaurantProvider initialSlug={restaurantSlug ?? 'default'}>
      <ThemeProviderWrapper>
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      </ThemeProviderWrapper>
    </RestaurantProvider>
  );
}

export default function App() {
  return <AppContent />;
}
