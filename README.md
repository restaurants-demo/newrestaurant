# Restaurant Website Builder

A production-ready, multi-tenant SaaS system for building and managing restaurant websites.

## Tech Stack

- **Frontend**: React 18, TypeScript (strict), Vite
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **UI**: Context API, functional components, responsive design

## Features

### Public Website (5 Pages)
- **Home**: Hero, about preview, featured dishes, testimonials, contact
- **About**: Story, mission, chef section, interior images
- **Menu**: Categories, items with images, prices, featured badge
- **Gallery**: Image grid with lightbox
- **Contact**: Form, address, phone, map, opening hours

### Admin Panel
- Dashboard: Reservations, orders, revenue chart
- Global Settings: Name, logo, colors, fonts, contact, hours
- Theme Engine: Database-driven CSS variables
- Page Builder: Add/edit/delete pages, set homepage, SEO meta
- Section Builder: Add, reorder, edit JSON content, toggle visibility
- Menu Management: Category/item CRUD, image upload, featured/availability
- Reservations: View, approve/reject

### Multi-Tenant
- All data scoped by `restaurant_id`
- Row Level Security on all tables
- Slug-based routing (`/admin/:restaurantSlug`)

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure Supabase**
   - Create a project at [supabase.com](https://supabase.com)
   - Run SQL migrations in `supabase/migrations/` (in order)
   - Create a storage bucket named `public`
   - Copy project URL and anon key

3. **Environment variables**
   ```env
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

4. **Create admin user**
   - Sign up a user via Supabase Auth
   - Insert into `users` table:
   ```sql
   INSERT INTO users (id, restaurant_id, role, email)
   VALUES ('auth-user-uuid', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'admin', 'your@email.com');
   ```

5. **Run**
   ```bash
   npm run dev
   ```

## Deployment (Vercel)

1. Connect repository to Vercel
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
3. Build command: `npm run build`
4. Output directory: `dist`

## Project Structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architecture documentation.
