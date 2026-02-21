-- Restaurant Website Builder - Initial Schema
-- Multi-tenant architecture with restaurant_id

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUMS
-- =====================================================

CREATE TYPE user_role AS ENUM ('admin', 'customer');

CREATE TYPE section_type AS ENUM (
  'hero', 'about', 'menu', 'gallery', 
  'testimonials', 'contact', 'reservation'
);

CREATE TYPE reservation_status AS ENUM ('pending', 'approved', 'rejected');

CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'preparing', 'delivered', 'cancelled');

-- =====================================================
-- TABLES
-- =====================================================

-- Restaurants (tenants)
CREATE TABLE restaurants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  domain TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_restaurants_slug ON restaurants(slug);
CREATE INDEX idx_restaurants_domain ON restaurants(domain);

-- Users (linked to restaurant for admin)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
  role user_role DEFAULT 'customer',
  email TEXT NOT NULL,
  full_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_restaurant ON users(restaurant_id);
CREATE INDEX idx_users_role ON users(role);

-- Theme settings per restaurant
CREATE TABLE theme_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE UNIQUE,
  primary_color TEXT DEFAULT '#d4af37',
  secondary_color TEXT DEFAULT '#c41e3a',
  background_color TEXT DEFAULT '#0a0a0a',
  font_family TEXT DEFAULT 'Inter, sans-serif',
  button_style TEXT DEFAULT 'rounded',
  border_radius TEXT DEFAULT '8px',
  logo_url TEXT,
  favicon_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_theme_settings_restaurant ON theme_settings(restaurant_id);

-- Global settings (contact, social, hours)
CREATE TABLE global_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE UNIQUE,
  tagline TEXT,
  address TEXT,
  phone TEXT,
  email TEXT,
  google_map_embed TEXT,
  opening_hours JSONB DEFAULT '{}',
  social_links JSONB DEFAULT '{}',
  delivery_zones JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_global_settings_restaurant ON global_settings(restaurant_id);

-- Pages
CREATE TABLE pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  is_homepage BOOLEAN DEFAULT FALSE,
  meta_title TEXT,
  meta_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(restaurant_id, slug)
);

CREATE INDEX idx_pages_restaurant ON pages(restaurant_id);
CREATE INDEX idx_pages_slug ON pages(restaurant_id, slug);

-- Sections (page builder)
CREATE TABLE sections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page_id UUID NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  section_type section_type NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  content JSONB DEFAULT '{}',
  is_visible BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sections_page ON sections(page_id);
CREATE INDEX idx_sections_order ON sections(page_id, order_index);

-- Menu categories
CREATE TABLE menu_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(restaurant_id, slug)
);

CREATE INDEX idx_menu_categories_restaurant ON menu_categories(restaurant_id);

-- Menu items
CREATE TABLE menu_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES menu_categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  is_featured BOOLEAN DEFAULT FALSE,
  is_available BOOLEAN DEFAULT TRUE,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_menu_items_restaurant ON menu_items(restaurant_id);
CREATE INDEX idx_menu_items_category ON menu_items(category_id);
CREATE INDEX idx_menu_items_featured ON menu_items(restaurant_id, is_featured);

-- Gallery images
CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt_text TEXT,
  category TEXT DEFAULT 'food',
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_gallery_restaurant ON gallery_images(restaurant_id);

-- Testimonials
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  author_role TEXT,
  content TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  avatar_url TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_testimonials_restaurant ON testimonials(restaurant_id);

-- Reservations
CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  party_size INTEGER NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  special_requests TEXT,
  status reservation_status DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_reservations_restaurant ON reservations(restaurant_id);
CREATE INDEX idx_reservations_date ON reservations(restaurant_id, reservation_date);
CREATE INDEX idx_reservations_status ON reservations(status);

-- Orders (for future order management)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  items JSONB NOT NULL DEFAULT '[]',
  total_amount DECIMAL(10,2) NOT NULL,
  status order_status DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_orders_restaurant ON orders(restaurant_id);
CREATE INDEX idx_orders_status ON orders(restaurant_id, status);
CREATE INDEX idx_orders_created ON orders(restaurant_id, created_at);

-- Contact form submissions
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_contact_submissions_restaurant ON contact_submissions(restaurant_id);

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE theme_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE global_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Restaurants: Public read for active restaurants
CREATE POLICY "Restaurants are viewable by everyone"
  ON restaurants FOR SELECT
  USING (true);

-- Restaurants: Only admins (via users table) can update
CREATE POLICY "Restaurant admins can update"
  ON restaurants FOR UPDATE
  USING (
    id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Users: Users can read own row
CREATE POLICY "Users can read own"
  ON users FOR SELECT
  USING (id = auth.uid());

-- Users: Admins can manage users in their restaurant
CREATE POLICY "Admins can manage users"
  ON users FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Theme settings: Public read
CREATE POLICY "Theme is viewable by everyone"
  ON theme_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage theme"
  ON theme_settings FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Global settings: Public read
CREATE POLICY "Global settings viewable by everyone"
  ON global_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage global settings"
  ON global_settings FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Pages: Public read
CREATE POLICY "Pages viewable by everyone"
  ON pages FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage pages"
  ON pages FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Sections: Public read
CREATE POLICY "Sections viewable by everyone"
  ON sections FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage sections"
  ON sections FOR ALL
  USING (
    page_id IN (SELECT id FROM pages WHERE restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin'))
  );

-- Menu: Public read
CREATE POLICY "Menu categories viewable by everyone"
  ON menu_categories FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage menu categories"
  ON menu_categories FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Menu items viewable by everyone"
  ON menu_items FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage menu items"
  ON menu_items FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Gallery: Public read
CREATE POLICY "Gallery viewable by everyone"
  ON gallery_images FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage gallery"
  ON gallery_images FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Testimonials: Public read
CREATE POLICY "Testimonials viewable by everyone"
  ON testimonials FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage testimonials"
  ON testimonials FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Reservations: Anyone can insert (public form)
CREATE POLICY "Anyone can create reservation"
  ON reservations FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can manage reservations"
  ON reservations FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Orders: Anyone can insert
CREATE POLICY "Anyone can create order"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can manage orders"
  ON orders FOR ALL
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- Contact: Anyone can insert
CREATE POLICY "Anyone can submit contact"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view contact submissions"
  ON contact_submissions FOR SELECT
  USING (
    restaurant_id IN (SELECT restaurant_id FROM users WHERE id = auth.uid() AND role = 'admin')
  );

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Get restaurant by slug
CREATE OR REPLACE FUNCTION get_restaurant_by_slug(slug_param TEXT)
RETURNS UUID AS $$
  SELECT id FROM restaurants WHERE slug = slug_param LIMIT 1;
$$ LANGUAGE SQL STABLE;
