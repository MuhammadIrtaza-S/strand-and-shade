-- Strand & Shade database. Run once in the Supabase SQL Editor.

create table users (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null default 'user' check (role in ('admin', 'worker', 'user')),
  created_at timestamptz not null default now()
);

create table products (
  id bigint generated always as identity primary key,
  name text not null,
  description text not null default '',
  category text not null,
  price integer not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  image_url text,
  created_at timestamptz not null default now()
);

create table orders (
  id bigint generated always as identity primary key,
  user_id bigint not null references users(id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'delivered', 'cancelled')),
  total integer not null,
  address text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

create table order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references orders(id) on delete cascade,
  product_id bigint references products(id) on delete set null,
  product_name text not null,
  price integer not null,
  quantity integer not null check (quantity > 0)
);

-- Security: the public cannot read these tables. Only our server can.
alter table users enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

grant usage on schema public to service_role;
grant select, insert, update, delete on users, products, orders, order_items to service_role;

-- Storage folder for product images (max 2 MB each)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 2097152,
        array['image/jpeg', 'image/png', 'image/webp']);

-- Sample products
insert into products (name, description, category, price, stock) values
('Argan Repair Shampoo', 'Gentle shampoo for dry and damaged hair.', 'Hair care', 1450, 30),
('Copper Brown Hair Colour', 'Permanent cream colour with good grey coverage.', 'Hair colour', 950, 40),
('Professional Hair Dryer', '2200W salon dryer with two speeds.', 'Tools', 6800, 12),
('Strong Hold Styling Gel', 'Keeps styles in place all day.', 'Styling', 650, 50),
('Keratin Hair Mask', 'Weekly treatment for smoother hair.', 'Hair care', 1800, 20),
('Stainless Steel Scissors', 'Sharp 6 inch hairdressing scissors.', 'Tools', 2200, 15),
('Charcoal Face Mask', 'Deep cleansing mask for salon facials.', 'Skin care', 1100, 25),
('Gel Nail Polish Set', 'Six long lasting shades.', 'Nails', 2500, 18);

select id, name, category, price, stock from products;
