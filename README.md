# NEXORA — Full-Stack E-Commerce Platform

> *Everything You Love. One Place.*

NEXORA is a full-stack e-commerce learning platform built with **React + Vite + TypeScript + Tailwind CSS** on the frontend and **Supabase (PostgreSQL, Auth, Storage, Edge Functions, Row Level Security)** on the backend.

All monetary values in PostgreSQL are stored as **integer paise** (`1 INR = 100 paise`). Payments use an **educational simulated payment flow** (optional Razorpay test-mode webhook template included) — no real money is ever charged.

---

## Project Structure

```text
nexora/
├── frontend/                   # React + Vite + TypeScript + Tailwind storefront & admin UI
│   ├── .env.example            # Public-only Vite environment template
│   └── src/
│       ├── lib/supabase.ts     # Supabase client & configuration check
│       ├── context/            # Auth, Cart, Wishlist, Shop, Theme, Toast contexts
│       ├── services/           # Typed services (auth, catalog, shopping, orders, storage)
│       ├── components/         # Reusable UI, layout, product, cart, auth guards
│       └── pages/              # Home, Shop, ProductDetails, Cart, Wishlist, Compare, Auth, Account, Checkout, Admin
├── supabase/
│   ├── config.toml             # Supabase CLI local project config
│   ├── migrations/
│   │   ├── 202612300001_initial_schema.sql     # All 23 tables, constraints, indexes, triggers
│   │   ├── 202612300002_rls_policies.sql       # RLS enabled on all 23 tables
│   │   ├── 202612300003_functions_and_rpcs.sql # Auth trigger, checkout RPC, simulated payment, cart merge
│   │   └── 202612300004_storage_buckets.sql    # 4 storage buckets + MIME/size limits + RLS
│   ├── seed.sql                # 12 categories, 32 brands, 60 products, images, variants, inventory, 3 coupons
│   └── functions/
│       ├── create-order/       # Edge Function wrapping transactional checkout RPC
│       ├── simulate-payment/   # Educational simulated payment processor
│       └── razorpay-webhook/   # Optional HMAC-verified Razorpay test webhook
└── docs/
    └── DATABASE.md             # Full schema, relationships, RLS matrix & RPC guide
```

---

## Quick Start

### 1. Run Frontend Locally
```powershell
cd frontend
npm install
npm run dev
```

### 2. Connect a Free Supabase Project
1. Create a free project at https://supabase.com.
2. In **Supabase Dashboard → SQL Editor**, run the 4 migration files in order:
   1. `supabase/migrations/202612300001_initial_schema.sql`
   2. `supabase/migrations/202612300002_rls_policies.sql`
   3. `supabase/migrations/202612300003_functions_and_rpcs.sql`
   4. `supabase/migrations/202612300004_storage_buckets.sql`
3. Run `supabase/seed.sql` to populate 12 categories, 32 brands, 60 products, variants, images, inventory, and coupons (`NEXORA10`, `WELCOME15`, `FLAT500`).
4. Copy `frontend/.env.example` to `frontend/.env.local` and set:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
   ```
   > **Security:** Never put `SUPABASE_SERVICE_ROLE_KEY` or `RAZORPAY_KEY_SECRET` in any `VITE_*` variable or frontend file.

### 3. Using Supabase CLI (Optional)
```powershell
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
supabase functions deploy create-order
supabase functions deploy simulate-payment
supabase functions deploy razorpay-webhook
```

### 4. Granting Admin Role (Server-Side Only)
Customers can **never** grant themselves admin privileges. After signing up with your account, run this in the Supabase SQL Editor:
```sql
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users WHERE email = 'your-admin-email@example.com'
ON CONFLICT (user_id, role) DO NOTHING;
```

---

## Testing Checklist
- Register, verify email, log in, log out, forgot password, password reset.
- Update profile & upload avatar (`profile-pictures` bucket, ≤2 MB).
- Add/delete shipping addresses.
- Guest cart merges into database cart on sign-in.
- Checkout via `/checkout`: verify server-calculated totals in paise, coupon validation (`NEXORA10`, `WELCOME15`, `FLAT500`), inventory decrement, idempotent order creation.
- Test both **Simulate Payment Success** and **Simulate Payment Failure**.
- Verify non-admin accounts are blocked from `/admin` and admin-only tables by RLS.
- As admin: create/archive product, upload product image (`product-images` bucket, ≤5 MB), adjust stock, manage categories/brands/coupons/orders/reviews/returns.

---

## Security Notes
- Row Level Security (RLS) is enabled on **all 23 tables**.
- `user_roles` cannot be inserted or modified by non-admin users.
- Checkout and simulated payments run inside `SECURITY DEFINER` PostgreSQL transactions with row locking (`FOR UPDATE`) to prevent overselling and negative inventory.
- `.env.local` is ignored by Git; only `.env.example` is committed.
