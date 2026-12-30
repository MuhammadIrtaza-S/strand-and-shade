# Strand & Shade

An online store for hairdressing and salon products. Customers browse and order, staff handle orders and stock, and the admin manages products and users.

**Live site:** https://strand-and-shade.vercel.app

## Screenshots

![Home page](screenshots/home.png)

![Shop page](screenshots/shop.png)

## Features

- Sign up and log in, with three roles: admin, worker and user
- Product search and category filter
- Cart, cash-on-delivery checkout and order history
- Staff dashboard for order status and stock
- Admin dashboard: add, edit and delete products with image upload, manage roles, see sales totals
- Responsive layout and dark mode

## Tech stack

- Next.js (App Router) with JavaScript
- Tailwind CSS and custom CSS
- Supabase (PostgreSQL database and image storage)
- bcryptjs for password hashing, jose for signed login cookies
- GitHub and Vercel

## Run it on your computer

1. Install Node.js 22 or newer.
2. Clone the project and install the packages:

   ```
   git clone https://github.com/MuhammadIrtaza-S/strand-and-shade.git
   cd strand-and-shade
   npm install
   ```

3. Create a Supabase project and run `schema.sql` in its SQL Editor.
4. Create a file named `.env.local` with the variables listed below.
5. Start the site with `npm run dev` and open http://localhost:3000.

To make the first admin, sign up on the site, then run this in the SQL Editor with your email:

```sql
update users set role = 'admin' where email = 'you@example.com';
```

## Environment variables

- `SUPABASE_URL`
- `SUPABASE_SECRET_KEY`
- `AUTH_SECRET`
