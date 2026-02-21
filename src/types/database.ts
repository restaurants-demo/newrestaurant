export type UserRole = 'admin' | 'customer';

export type SectionType =
  | 'hero'
  | 'about'
  | 'menu'
  | 'gallery'
  | 'testimonials'
  | 'contact'
  | 'reservation';

export type ReservationStatus = 'pending' | 'approved' | 'rejected';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'delivered'
  | 'cancelled';

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  domain: string | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  restaurant_id: string | null;
  role: UserRole;
  email: string;
  full_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface ThemeSettings {
  id: string;
  restaurant_id: string;
  primary_color: string;
  secondary_color: string;
  background_color: string;
  font_family: string;
  button_style: string;
  border_radius: string;
  logo_url: string | null;
  favicon_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface OpeningHours {
  [day: string]: {
    open: string;
    close: string;
    closed?: boolean;
  };
}

export interface SocialLinks {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  youtube?: string;
}

export interface DeliveryZone {
  name: string;
  min_order: number;
  fee: number;
}

export interface GlobalSettings {
  id: string;
  restaurant_id: string;
  tagline: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  google_map_embed: string | null;
  opening_hours: OpeningHours;
  social_links: SocialLinks;
  delivery_zones: DeliveryZone[];
  created_at: string;
  updated_at: string;
}

export interface Page {
  id: string;
  restaurant_id: string;
  title: string;
  slug: string;
  is_homepage: boolean;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface Section {
  id: string;
  page_id: string;
  section_type: SectionType;
  order_index: number;
  content: SectionContent;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export type SectionContent = Record<string, unknown>;

export interface HeroContent extends SectionContent {
  headline?: string;
  subheadline?: string;
  cta_primary_text?: string;
  cta_primary_link?: string;
  cta_secondary_text?: string;
  cta_secondary_link?: string;
  background_image?: string;
}

export interface MenuCategory {
  id: string;
  restaurant_id: string;
  name: string;
  slug: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  restaurant_id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_featured: boolean;
  is_available: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface GalleryImage {
  id: string;
  restaurant_id: string;
  url: string;
  alt_text: string | null;
  category: string;
  order_index: number;
  created_at: string;
}

export interface Testimonial {
  id: string;
  restaurant_id: string;
  author_name: string;
  author_role: string | null;
  content: string;
  rating: number | null;
  avatar_url: string | null;
  order_index: number;
  is_visible: boolean;
  created_at: string;
}

export interface Reservation {
  id: string;
  restaurant_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  party_size: number;
  reservation_date: string;
  reservation_time: string;
  special_requests: string | null;
  status: ReservationStatus;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  restaurant_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  items: OrderItem[];
  total_amount: number;
  status: OrderStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  menu_item_id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface ContactSubmission {
  id: string;
  restaurant_id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}
