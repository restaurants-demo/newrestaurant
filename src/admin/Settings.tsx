import React, { useState } from 'react';
import { useRestaurant } from '@/context/RestaurantContext';
import { useTheme } from '@/context/ThemeContext';
import { getThemeSettings, upsertThemeSettings } from '@/services/theme.service';
import { getGlobalSettings, upsertGlobalSettings } from '@/services/globalSettings.service';
import { supabase } from '@/services/supabase';
import { useQuery } from '@/hooks/useQuery';

export function Settings() {
  const { restaurantId, restaurant } = useRestaurant();
  const { setThemeFromDb } = useTheme();
  const [theme] = useQuery(
    () => (restaurantId ? getThemeSettings(restaurantId) : Promise.resolve(null)),
    [restaurantId]
  );
  const [globalSettings] = useQuery(
    () => (restaurantId ? getGlobalSettings(restaurantId) : Promise.resolve(null)),
    [restaurantId]
  );

  const [form, setForm] = useState({
    restaurantName: restaurant?.name ?? '',
    primaryColor: theme?.primary_color ?? '#d4af37',
    secondaryColor: theme?.secondary_color ?? '#c41e3a',
    backgroundColor: theme?.background_color ?? '#0a0a0a',
    fontFamily: theme?.font_family ?? 'Inter, sans-serif',
    borderRadius: theme?.border_radius ?? '8px',
    tagline: globalSettings?.tagline ?? '',
    address: globalSettings?.address ?? '',
    phone: globalSettings?.phone ?? '',
    email: globalSettings?.email ?? '',
    openingHours: JSON.stringify(globalSettings?.opening_hours ?? {}, null, 2),
  });

  const handleThemeSave = async () => {
    if (!restaurantId) return;
    await upsertThemeSettings(restaurantId, {
      primary_color: form.primaryColor,
      secondary_color: form.secondaryColor,
      background_color: form.backgroundColor,
      font_family: form.fontFamily,
      border_radius: form.borderRadius,
    });
    await setThemeFromDb(restaurantId);
  };

  const handleGlobalSave = async () => {
    if (!restaurantId) return;
    let openingHours = {};
    try {
      openingHours = JSON.parse(form.openingHours) as Record<string, unknown>;
    } catch {
      // keep default
    }
    await upsertGlobalSettings(restaurantId, {
      tagline: form.tagline || null,
      address: form.address || null,
      phone: form.phone || null,
      email: form.email || null,
      opening_hours: openingHours,
    });
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !restaurantId) return;
    const path = `${restaurantId}/logo-${Date.now()}`;
    await supabase.storage.from('public').upload(path, file, { upsert: true });
    const { data } = supabase.storage.from('public').getPublicUrl(path);
    await supabase.from('theme_settings').update({ logo_url: data.publicUrl }).eq('restaurant_id', restaurantId);
    await setThemeFromDb(restaurantId);
  };

  return (
    <div className="admin-settings">
      <h1>Global Settings</h1>
      <div className="admin-form-section">
        <h2>Theme</h2>
        <div className="admin-form-row">
          <label>Primary Color</label>
          <input
            type="color"
            value={form.primaryColor}
            onChange={(e) => setForm((f) => ({ ...f, primaryColor: e.target.value }))}
          />
          <input
            type="text"
            value={form.primaryColor}
            onChange={(e) => setForm((f) => ({ ...f, primaryColor: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Secondary Color</label>
          <input
            type="color"
            value={form.secondaryColor}
            onChange={(e) => setForm((f) => ({ ...f, secondaryColor: e.target.value }))}
          />
          <input
            type="text"
            value={form.secondaryColor}
            onChange={(e) => setForm((f) => ({ ...f, secondaryColor: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Background Color</label>
          <input
            type="color"
            value={form.backgroundColor}
            onChange={(e) => setForm((f) => ({ ...f, backgroundColor: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Font Family</label>
          <input
            type="text"
            value={form.fontFamily}
            onChange={(e) => setForm((f) => ({ ...f, fontFamily: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Border Radius</label>
          <input
            type="text"
            value={form.borderRadius}
            onChange={(e) => setForm((f) => ({ ...f, borderRadius: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Logo</label>
          <input type="file" accept="image/*" onChange={handleLogoUpload} />
        </div>
        <button type="button" className="btn btn-primary" onClick={handleThemeSave}>
          Save Theme
        </button>
      </div>
      <div className="admin-form-section">
        <h2>Contact & Info</h2>
        <div className="admin-form-row">
          <label>Tagline</label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Address</label>
          <input
            type="text"
            value={form.address}
            onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Phone</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div className="admin-form-row">
          <label>Opening Hours (JSON)</label>
          <textarea
            rows={10}
            value={form.openingHours}
            onChange={(e) => setForm((f) => ({ ...f, openingHours: e.target.value }))}
          />
        </div>
        <button type="button" className="btn btn-primary" onClick={handleGlobalSave}>
          Save Settings
        </button>
      </div>
    </div>
  );
}
