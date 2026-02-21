-- Seed default restaurant for development
-- Run this after 00001_initial_schema.sql

INSERT INTO restaurants (id, name, slug)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Cuisine Wave Restaurant',
  'default'
)
ON CONFLICT DO NOTHING;

INSERT INTO theme_settings (restaurant_id, primary_color, secondary_color, background_color)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '#d4af37',
  '#c41e3a',
  '#0a0a0a'
)
ON CONFLICT (restaurant_id) DO NOTHING;

INSERT INTO global_settings (restaurant_id, tagline, address, phone, email)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Taste & Feel the Spirit of Best Quality',
  '123 Main Street, City',
  '+1 234 567 890',
  'hello@cuisinewave.com'
)
ON CONFLICT (restaurant_id) DO NOTHING;

INSERT INTO pages (restaurant_id, title, slug, is_homepage)
VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Home', 'home', true),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'About', 'about', false),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Menu', 'menu', false),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Gallery', 'gallery', false),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Contact', 'contact', false);

-- Add homepage sections
INSERT INTO sections (page_id, section_type, order_index, content, is_visible)
SELECT p.id, 'hero', 0, '{"headline":"Cuisine Wave Restaurant","subheadline":"Taste & Feel the Spirit of Best Quality","cta_primary_text":"Reserve Table","cta_primary_link":"/contact","cta_secondary_text":"View Menu","cta_secondary_link":"/menu"}', true
FROM pages p
WHERE p.restaurant_id = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' AND p.slug = 'home';

INSERT INTO sections (page_id, section_type, order_index, content, is_visible)
SELECT p.id, 'about', 1, '{"title":"About Us","body":"We bring you the finest culinary experience with a blend of tradition and innovation. Our chefs craft each dish with passion and the finest ingredients.","cta_text":"Learn More","cta_link":"/about"}', true
FROM pages p
WHERE p.restaurant_id = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' AND p.slug = 'home';

INSERT INTO sections (page_id, section_type, order_index, content, is_visible)
SELECT p.id, 'menu', 2, '{}', true
FROM pages p
WHERE p.restaurant_id = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' AND p.slug = 'home';

INSERT INTO sections (page_id, section_type, order_index, content, is_visible)
SELECT p.id, 'testimonials', 3, '{}', true
FROM pages p
WHERE p.restaurant_id = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' AND p.slug = 'home';

INSERT INTO sections (page_id, section_type, order_index, content, is_visible)
SELECT p.id, 'contact', 4, '{}', true
FROM pages p
WHERE p.restaurant_id = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' AND p.slug = 'home';

-- Menu categories
INSERT INTO menu_categories (restaurant_id, name, slug, order_index)
VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Starters', 'starters', 0),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Main Course', 'main-course', 1),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Desserts', 'desserts', 2),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Drinks', 'drinks', 3);
