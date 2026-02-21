# Restaurant Website Builder - Architecture

## Overview

A production-ready, multi-tenant Restaurant Website Builder with:
- **Public website**: 5 dynamic pages (Home, About, Menu, Gallery, Contact)
- **Admin panel**: Dashboard, theme engine, page/section builder, menu & reservation management
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Multi-tenant**: All data scoped by `restaurant_id`

---

## Folder Structure

```
src/
  components/          # Reusable UI components
    sections/           # Section types (hero, about, menu, etc.)
    SectionRenderer.tsx  # Dynamic section rendering
    ProtectedRoute.tsx   # Admin route guard
  pages/               # Public website pages
  layouts/              # PublicLayout
  admin/                # Admin panel pages & layout
  hooks/                # useAuth, useQuery
  context/              # ThemeContext, RestaurantContext
  services/             # Supabase & API services
  types/                # TypeScript interfaces
  styles/               # Global + component CSS
```

---

## Theme Engine

**Storage**: `theme_settings` table (per restaurant)

**Application**: `ThemeContext` fetches settings and applies CSS variables:
```css
--color-primary
--color-secondary
--color-background
--font-family
--button-style
--border-radius
```

**Flow**:
1. `ThemeProvider` receives `restaurantId` from `RestaurantContext`
2. Fetches theme via `getThemeSettings(restaurantId)`
3. Calls `applyThemeVariables(theme)` to set `document.documentElement.style`
4. All components use `var(--color-primary)` etc. — no hardcoded colors

---

## Section Renderer

Sections are stored in the `sections` table with `section_type` and `content` (JSONB).

**Section types**: hero, about, menu, gallery, testimonials, contact, reservation

**Rendering**:
```tsx
sections
  .sort((a, b) => a.order_index - b.order_index)
  .map(section => {
    switch (section.section_type) {
      case 'hero': return <HeroSection section={section} ... />;
      case 'menu': return <MenuSection items={featuredItems} />;
      // ...
    }
  });
```

---

## Protected Route

```tsx
<ProtectedRoute>
  <AdminLayout />
</ProtectedRoute>
```

**Checks**:
1. Auth loading → spinner
2. No user → redirect to `/admin/login`
3. Restaurant loading → loading message
4. No restaurant → "Restaurant Not Found"
5. Not admin → "Access Denied"

**Admin check**: `users` table, `role = 'admin'` and `restaurant_id` matches current tenant.

---

## Routing

| Path | Component |
|------|-----------|
| `/` | PublicLayout (Home) |
| `/about` | AboutPage |
| `/menu` | MenuPage |
| `/gallery` | GalleryPage |
| `/contact` | ContactPage |
| `/admin` | Redirect to `/admin/default` |
| `/admin/login` | AdminLoginPage |
| `/admin/:restaurantSlug` | AdminLayout (Dashboard) |
| `/admin/:restaurantSlug/settings` | Settings |
| `/admin/:restaurantSlug/pages` | PagesManager |
| `/admin/:restaurantSlug/menu` | MenuManager |
| `/admin/:restaurantSlug/reservations` | ReservationsManager |

---

## Database Schema Summary

- **restaurants**: Tenants
- **users**: Auth-linked, role + restaurant_id
- **theme_settings**: Per-restaurant theme
- **global_settings**: Contact, hours, social
- **pages**: Dynamic pages with slug, homepage flag
- **sections**: Page builder sections (order_index, content JSONB)
- **menu_categories**, **menu_items**
- **gallery_images**, **testimonials**
- **reservations**, **orders**, **contact_submissions**

All tables use `restaurant_id` for multi-tenancy. RLS policies enforce:
- Public read for content
- Insert for reservations/orders/contact (anyone)
- Admin-only write

---

## Setup

1. Create Supabase project
2. Run migrations: `supabase/migrations/00001_*.sql`, `00002_*.sql`
3. Create storage bucket `public` for logos/images
4. Add env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
5. Create admin user in Supabase Auth, insert into `users` with `role='admin'` and `restaurant_id`

---

## Deployment (Vercel)

- Build command: `npm run build`
- Output: `dist/`
- Set environment variables in Vercel dashboard
