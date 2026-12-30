-- ============================================================================
-- NEXORA Development Seed Data
-- Generated from existing frontend catalog (12 categories, 32 brands, 60 products)
-- Monetary values in INTEGER PAISE (1 INR = 100 paise)
-- ============================================================================

-- 1. Categories
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('electronics', 'Electronics', 'Electronics', 'Headphones, cameras, smartwatches & audio gear built for everyday brilliance.', '#7357FF', '#F1EEFF', 'rgba(115, 87, 255, 0.16)', '#4F37CC', 'Headphones', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80', 0) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('fashion', 'Fashion', 'Fashion', 'Effortless streetwear, tailored layers, sneakers & timeless accessories.', '#FF789A', '#FFF0F4', 'rgba(255, 120, 154, 0.16)', '#C93A62', 'Shirt', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80', 1) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('home-living', 'Home & Living', 'Home', 'Warm lighting, sculpted decor, cozy textiles & modern living accents.', '#FF7043', '#FFF2EC', 'rgba(255, 112, 67, 0.16)', '#C4451E', 'Sofa', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80', 2) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('beauty', 'Beauty & Personal Care', 'Beauty', 'Botanical skincare, signature scents, daily glow serums & grooming kits.', '#E95B8A', '#FEF0F5', 'rgba(233, 91, 138, 0.16)', '#B5305D', 'Sparkles', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80', 3) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('sports-fitness', 'Sports & Fitness', 'Fitness', 'Training gear, yoga essentials, recovery tools & outdoor performance kit.', '#25B897', '#EBFBF6', 'rgba(120, 220, 194, 0.16)', '#157A63', 'Dumbbell', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80', 4) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('gaming', 'Gaming', 'Gaming', 'Tactile keyboards, precision mice, headsets & immersive desk setups.', '#5B45F5', '#EEECFF', 'rgba(91, 69, 245, 0.16)', '#3C28C4', 'Gamepad2', 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80', 5) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('books-education', 'Books & Education', 'Books', 'Design monographs, inspiring fiction, science reads & learning kits.', '#E5AE00', '#FFF9E0', 'rgba(255, 216, 77, 0.16)', '#8C6800', 'BookOpen', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80', 6) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('toys-hobbies', 'Toys & Hobbies', 'Hobbies', 'Creative building sets, board games, vinyl art toys & DIY craft kits.', '#FF8A3D', '#FFF3E8', 'rgba(255, 138, 61, 0.16)', '#B85414', 'Puzzle', 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80', 7) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('kitchen-appliances', 'Kitchen & Appliances', 'Kitchen', 'Espresso makers, chef knives, ceramic cookware & countertop favorites.', '#0EA5A4', '#E9FAFA', 'rgba(14, 165, 164, 0.16)', '#0A6F6E', 'Utensils', 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80', 8) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('travel-accessories', 'Travel & Accessories', 'Travel', 'Cabin luggage, weatherproof backpacks, organizers & commuter gear.', '#3B82F6', '#EEF5FF', 'rgba(59, 130, 246, 0.16)', '#1E56B8', 'Briefcase', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', 9) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('stationery', 'Stationery', 'Stationery', 'Dot-grid notebooks, fountain pens, desk trays & tactile paper goods.', '#A855F7', '#F6EEFF', 'rgba(168, 85, 247, 0.16)', '#7529BF', 'PenTool', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=900&q=80', 10) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;
INSERT INTO public.categories (slug, name, short_name, description, accent_color, soft_bg, dark_soft_bg, text_color, icon_name, image_url, sort_order) VALUES ('health-lifestyle', 'Health & Lifestyle', 'Wellness', 'Mindful self-care, sleep aids, diffusers, hydration & daily balance.', '#10B981', '#ECFDF5', 'rgba(16, 185, 129, 0.16)', '#0A7A55', 'HeartPulse', 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80', 11) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, image_url = EXCLUDED.image_url;

-- 2. Brands
INSERT INTO public.brands (slug, name, description) VALUES ('aerokitchen', 'AeroKitchen', 'Curated NEXORA partner brand: AeroKitchen') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('arcadelab', 'ArcadeLab', 'Curated NEXORA partner brand: ArcadeLab') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('atelier-nine', 'Atelier Nine', 'Curated NEXORA partner brand: Atelier Nine') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('atelier-press', 'Atelier Press', 'Curated NEXORA partner brand: Atelier Press') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('aura-skin', 'Aura Skin', 'Curated NEXORA partner brand: Aura Skin') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('aurelia-eyewear', 'Aurelia Eyewear', 'Curated NEXORA partner brand: Aurelia Eyewear') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('bloom-ritual', 'Bloom Ritual', 'Curated NEXORA partner brand: Bloom Ritual') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('brewcraft', 'BrewCraft', 'Curated NEXORA partner brand: BrewCraft') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('brickcraft', 'BrickCraft', 'Curated NEXORA partner brand: BrickCraft') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('calmcraft', 'CalmCraft', 'Curated NEXORA partner brand: CalmCraft') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('culinara', 'Culinara', 'Curated NEXORA partner brand: Culinara') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('flexcore', 'FlexCore', 'Curated NEXORA partner brand: FlexCore') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('forma-home', 'Forma Home', 'Curated NEXORA partner brand: Forma Home') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('harvest-print', 'Harvest Print', 'Curated NEXORA partner brand: Harvest Print') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('haven-goods', 'Haven Goods', 'Curated NEXORA partner brand: Haven Goods') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('ironpulse', 'IronPulse', 'Curated NEXORA partner brand: IronPulse') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('keyforge', 'KeyForge', 'Curated NEXORA partner brand: KeyForge') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('kinetix-tech', 'Kinetix Tech', 'Curated NEXORA partner brand: Kinetix Tech') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('koto-basics', 'Koto Basics', 'Curated NEXORA partner brand: Koto Basics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('maison-nori', 'Maison Nori', 'Curated NEXORA partner brand: Maison Nori') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('nordaudio', 'NordAudio', 'Curated NEXORA partner brand: NordAudio') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('nordic-nest', 'Nordic Nest', 'Curated NEXORA partner brand: Nordic Nest') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('northstar-books', 'Northstar Books', 'Curated NEXORA partner brand: Northstar Books') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('notecraft', 'NoteCraft', 'Curated NEXORA partner brand: NoteCraft') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('optiklab', 'OptikLab', 'Curated NEXORA partner brand: OptikLab') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('paperloop', 'PaperLoop', 'Curated NEXORA partner brand: PaperLoop') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('playhouse-guild', 'Playhouse Guild', 'Curated NEXORA partner brand: Playhouse Guild') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('roamgear', 'RoamGear', 'Curated NEXORA partner brand: RoamGear') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('snapjoy', 'SnapJoy', 'Curated NEXORA partner brand: SnapJoy') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('soundcore-studio', 'SoundCore Studio', 'Curated NEXORA partner brand: SoundCore Studio') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('velox-wear', 'Velox Wear', 'Curated NEXORA partner brand: Velox Wear') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.brands (slug, name, description) VALUES ('wonderpress', 'WonderPress', 'Curated NEXORA partner brand: WonderPress') ON CONFLICT (slug) DO NOTHING;

-- 3. Coupons
INSERT INTO public.coupons (code, description, discount_type, discount_value, min_order_paise, max_discount_paise, is_active) VALUES ('NEXORA10', '10% off demo orders above ₹999', 'percent', 10, 99900, 150000, TRUE) ON CONFLICT (code) DO NOTHING;
INSERT INTO public.coupons (code, description, discount_type, discount_value, min_order_paise, max_discount_paise, is_active) VALUES ('WELCOME15', '15% off first welcome order', 'percent', 15, 49900, 250000, TRUE) ON CONFLICT (code) DO NOTHING;
INSERT INTO public.coupons (code, description, discount_type, discount_value, min_order_paise, max_discount_paise, is_active) VALUES ('FLAT500', 'Flat ₹500 off orders above ₹4,999', 'fixed', 50000, 499900, 50000, TRUE) ON CONFLICT (code) DO NOTHING;

-- 4. Products, Images, Variants & Inventory

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'pulse-anc-wireless-headphones', 'NX-EL-01', 'Pulse ANC Wireless Headphones',
  (SELECT id FROM public.categories WHERE slug = 'electronics'),
  (SELECT id FROM public.brands WHERE slug = 'soundcore-studio'),
  'Featherweight over-ear headphones with adaptive hybrid noise cancellation, spatial audio staging, and 44 hours of battery life on a single USB-C charge.', 1512000, 1992000, 4.9, 842,
  ARRAY['audio', 'wireless', 'noise cancelling', 'bluetooth', 'headphones']::text[], '{"Battery Life":"44 Hours (ANC On)","Driver Size":"40mm Titanium","Connectivity":"Bluetooth 5.4 + 3.5mm","Weight":"248 g","Charging":"USB-C Fast Charge (10 min = 5 hrs)"}'::jsonb, ARRAY['Adaptive hybrid ANC', 'Multipoint pairing', 'Memory foam earcups', 'Low-latency film mode']::text[], 'Best Seller',
  true, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80', 'Pulse ANC Wireless Headphones', true, 0 FROM public.products WHERE slug = 'pulse-anc-wireless-headphones' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80', 'Pulse ANC Wireless Headphones', false, 1 FROM public.products WHERE slug = 'pulse-anc-wireless-headphones' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80', 'Pulse ANC Wireless Headphones', false, 2 FROM public.products WHERE slug = 'pulse-anc-wireless-headphones' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 18, 5 FROM public.products WHERE slug = 'pulse-anc-wireless-headphones' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 18, 0, 18, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'pulse-anc-wireless-headphones' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-01-V1', 'Midnight Navy', '#22223B', NULL FROM public.products WHERE slug = 'pulse-anc-wireless-headphones' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-01-V2', 'Electric Violet', '#7357FF', NULL FROM public.products WHERE slug = 'pulse-anc-wireless-headphones' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-01-V3', 'Warm Sand', '#E4D7C5', NULL FROM public.products WHERE slug = 'pulse-anc-wireless-headphones' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'chrono-neo-smartwatch-pro', 'NX-EL-02', 'Chrono Neo Smartwatch Pro',
  (SELECT id FROM public.categories WHERE slug = 'electronics'),
  (SELECT id FROM public.brands WHERE slug = 'kinetix-tech'),
  'Vibrant AMOLED fitness and lifestyle smartwatch with dual-frequency GPS, sapphire glass lens, sleep readiness scoring, and 10-day typical battery life.', 1832000, 2312000, 4.8, 615,
  ARRAY['smartwatch', 'fitness', 'gps', 'wearable', 'tech']::text[], '{"Display":"1.43\" AMOLED (1000 nits)","Water Resistance":"5 ATM / 50m","Battery Life":"10 Days","Sensors":"SpO2, HRV, Dual GPS","Case Material":"Anodized Aluminum"}'::jsonb, ARRAY['Sapphire lens protection', 'Offline music storage', '120+ workout modes', 'Magnetic quick-swap straps']::text[], NULL,
  true, true, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80', 'Chrono Neo Smartwatch Pro', true, 0 FROM public.products WHERE slug = 'chrono-neo-smartwatch-pro' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80', 'Chrono Neo Smartwatch Pro', false, 1 FROM public.products WHERE slug = 'chrono-neo-smartwatch-pro' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 24, 5 FROM public.products WHERE slug = 'chrono-neo-smartwatch-pro' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 24, 0, 24, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'chrono-neo-smartwatch-pro' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-02-V1', 'Graphite', '#2B2D42', NULL FROM public.products WHERE slug = 'chrono-neo-smartwatch-pro' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-02-V2', 'Silver Mist', '#CBD5E1', NULL FROM public.products WHERE slug = 'chrono-neo-smartwatch-pro' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-02-V3', 'Coral Accent', '#FF789A', NULL FROM public.products WHERE slug = 'chrono-neo-smartwatch-pro' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'retro-frame-mirrorless-camera', 'NX-EL-03', 'Lumina M50 Mirrorless Camera',
  (SELECT id FROM public.categories WHERE slug = 'electronics'),
  (SELECT id FROM public.brands WHERE slug = 'optiklab'),
  'Compact APS-C creator camera featuring a tactile anodized body, 4K 60fps 10-bit video capture, articulating touch screen, and vintage film simulations.', 5992000, 7192000, 4.9, 412,
  ARRAY['camera', 'photography', 'mirrorless', '4k', 'creator']::text[], '{"Sensor":"26.1 MP APS-C BSI","Video":"4K / 60fps 10-bit","Stabilization":"5-Axis In-Body","Weight":"398 g (body only)","Mount":"OL-Mount Native"}'::jsonb, ARRAY['Eye-tracking autofocus', 'Built-in film recipes', 'USB-C webcam ready', 'Weather-sealed dials']::text[], NULL,
  true, false, true, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80', 'Lumina M50 Mirrorless Camera', true, 0 FROM public.products WHERE slug = 'retro-frame-mirrorless-camera' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80', 'Lumina M50 Mirrorless Camera', false, 1 FROM public.products WHERE slug = 'retro-frame-mirrorless-camera' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 9, 5 FROM public.products WHERE slug = 'retro-frame-mirrorless-camera' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 9, 0, 9, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'retro-frame-mirrorless-camera' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-03-V1', 'Classic Black', '#1F2029', NULL FROM public.products WHERE slug = 'retro-frame-mirrorless-camera' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-03-V2', 'Brushed Silver', '#D1D5DB', NULL FROM public.products WHERE slug = 'retro-frame-mirrorless-camera' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'airpods-studio-true-wireless', 'NX-EL-04', 'EchoBuds Pro True Wireless',
  (SELECT id FROM public.categories WHERE slug = 'electronics'),
  (SELECT id FROM public.brands WHERE slug = 'soundcore-studio'),
  'Pocket-sized wireless earbuds tuned for punchy clarity, featuring transparency mode, wireless charging case, and IPX5 sweat protection.', 792000, 1160000, 4.7, 730,
  ARRAY['earbuds', 'wireless', 'bluetooth', 'portable', 'audio']::text[], '{"Total Battery":"32 Hours with Case","Water Rating":"IPX5 Sweatproof","Microphones":"6-Mic AI Beamforming","Charging":"Qi Wireless + USB-C"}'::jsonb, ARRAY['Active noise cancellation', 'Instant open-case pairing', 'Customizable EQ app', 'Find-my-buds chime']::text[], 'Great Value',
  false, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80', 'EchoBuds Pro True Wireless', true, 0 FROM public.products WHERE slug = 'airpods-studio-true-wireless' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 36, 5 FROM public.products WHERE slug = 'airpods-studio-true-wireless' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 36, 0, 36, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'airpods-studio-true-wireless' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-04-V1', 'Pearl White', '#F8FAFC', NULL FROM public.products WHERE slug = 'airpods-studio-true-wireless' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-04-V2', 'Slate Purple', '#7357FF', NULL FROM public.products WHERE slug = 'airpods-studio-true-wireless' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-04-V3', 'Mint Frost', '#78DCC2', NULL FROM public.products WHERE slug = 'airpods-studio-true-wireless' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'wave-portable-bluetooth-speaker', 'NX-EL-05', 'Wave 360 Portable Speaker',
  (SELECT id FROM public.categories WHERE slug = 'electronics'),
  (SELECT id FROM public.brands WHERE slug = 'nordaudio'),
  'Waterproof cylindrical speaker delivering 360-degree room-filling sound, wrapped in acoustic knit fabric with a braided carry strap.', 632000, 872000, 4.6, 289,
  ARRAY['speaker', 'bluetooth', 'waterproof', 'outdoor', 'audio']::text[], '{"Output":"24W Stereo Dual Radiator","Battery Life":"18 Hours","Water Rating":"IP67 Dust & Waterproof","Weight":"540 g"}'::jsonb, ARRAY['True stereo pairing', 'Floats on water', 'Hands-free speakerphone', 'USB-C fast recharge']::text[], NULL,
  false, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80', 'Wave 360 Portable Speaker', true, 0 FROM public.products WHERE slug = 'wave-portable-bluetooth-speaker' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 22, 5 FROM public.products WHERE slug = 'wave-portable-bluetooth-speaker' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 22, 0, 22, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'wave-portable-bluetooth-speaker' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-05-V1', 'Sunset Orange', '#FF7043', NULL FROM public.products WHERE slug = 'wave-portable-bluetooth-speaker' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-05-V2', 'Deep Navy', '#22223B', NULL FROM public.products WHERE slug = 'wave-portable-bluetooth-speaker' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-EL-05-V3', 'Sage Mint', '#78DCC2', NULL FROM public.products WHERE slug = 'wave-portable-bluetooth-speaker' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'cloudstride-colorblock-sneakers', 'NX-FA-01', 'CloudStride Colorblock Sneakers',
  (SELECT id FROM public.categories WHERE slug = 'fashion'),
  (SELECT id FROM public.brands WHERE slug = 'velox-wear'),
  'Everyday lifestyle sneakers combining breathable suede panels, rebound foam midsoles, and playful colorblock accents built for all-day city miles.', 944000, 1184000, 4.8, 540,
  ARRAY['sneakers', 'shoes', 'streetwear', 'casual', 'fashion']::text[], '{"Upper":"Recycled Mesh + Suede","Midsole":"Dual-Density CloudFoam","Outsole":"High-Grip Natural Rubber","Drop":"8 mm"}'::jsonb, ARRAY['Breathable knit tongue', 'Ergonomic arch support', 'Stain-resistant finish', 'Extra tonal laces included']::text[], 'Trending',
  true, true, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 'CloudStride Colorblock Sneakers', true, 0 FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80', 'CloudStride Colorblock Sneakers', false, 1 FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 31, 5 FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 31, 0, 31, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V1', 'Crimson Pop', '#FF4B5C', 'US 7' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V2', 'Crimson Pop', '#FF4B5C', 'US 8' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V3', 'Crimson Pop', '#FF4B5C', 'US 9' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V4', 'Crimson Pop', '#FF4B5C', 'US 10' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V5', 'Crimson Pop', '#FF4B5C', 'US 11' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V6', 'Cream Violet', '#7357FF', 'US 7' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V7', 'Cream Violet', '#7357FF', 'US 8' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V8', 'Cream Violet', '#7357FF', 'US 9' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V9', 'Cream Violet', '#7357FF', 'US 10' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V10', 'Cream Violet', '#7357FF', 'US 11' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V11', 'Cloud White', '#F1F5F9', 'US 7' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V12', 'Cloud White', '#F1F5F9', 'US 8' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V13', 'Cloud White', '#F1F5F9', 'US 9' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V14', 'Cloud White', '#F1F5F9', 'US 10' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-01-V15', 'Cloud White', '#F1F5F9', 'US 11' FROM public.products WHERE slug = 'cloudstride-colorblock-sneakers' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'sunday-oversized-fleece-hoodie', 'NX-FA-02', 'Sunday Oversized Fleece Hoodie',
  (SELECT id FROM public.categories WHERE slug = 'fashion'),
  (SELECT id FROM public.brands WHERE slug = 'koto-basics'),
  'Heavyweight 420gsm organic cotton fleece with a relaxed boxy silhouette, drop shoulders, and double-lined hood that holds its shape wash after wash.', 592000, 760000, 4.9, 418,
  ARRAY['hoodie', 'fleece', 'streetwear', 'cotton', 'apparel']::text[], '{"Fabric":"100% Organic Cotton Fleece","Weight":"420 GSM","Fit":"Relaxed Oversized","Care":"Cold Gentle Machine Wash"}'::jsonb, ARRAY['Pre-shrunk garment dye', 'No-drawstring clean hood', 'Reinforced rib cuffs', 'Hidden phone pocket']::text[], NULL,
  false, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80', 'Sunday Oversized Fleece Hoodie', true, 0 FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 45, 5 FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 45, 0, 45, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V1', 'Blush Coral', '#FF789A', 'XS' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V2', 'Blush Coral', '#FF789A', 'S' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V3', 'Blush Coral', '#FF789A', 'M' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V4', 'Blush Coral', '#FF789A', 'L' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V5', 'Blush Coral', '#FF789A', 'XL' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V6', 'Charcoal Ink', '#25243A', 'XS' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V7', 'Charcoal Ink', '#25243A', 'S' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V8', 'Charcoal Ink', '#25243A', 'M' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V9', 'Charcoal Ink', '#25243A', 'L' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V10', 'Charcoal Ink', '#25243A', 'XL' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V11', 'Oat Cream', '#EAE0CC', 'XS' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V12', 'Oat Cream', '#EAE0CC', 'S' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V13', 'Oat Cream', '#EAE0CC', 'M' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V14', 'Oat Cream', '#EAE0CC', 'L' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-02-V15', 'Oat Cream', '#EAE0CC', 'XL' FROM public.products WHERE slug = 'sunday-oversized-fleece-hoodie' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'solstice-polarized-sunglasses', 'NX-FA-03', 'Solstice Polarized Sunglasses',
  (SELECT id FROM public.categories WHERE slug = 'fashion'),
  (SELECT id FROM public.brands WHERE slug = 'aurelia-eyewear'),
  'Hand-finished Italian acetate frames paired with CR-39 polarized lenses offering 100% UVA/UVB protection and featherlight balance.', 544000, 784000, 4.7, 263,
  ARRAY['sunglasses', 'eyewear', 'accessories', 'polarized', 'summer']::text[], '{"Frame":"Bio-Based Acetate","Lenses":"CR-39 Polarized UV400","Lens Width":"52 mm","Includes":"Hard Case + Microfiber Cloth"}'::jsonb, ARRAY['Scratch-resistant coating', 'Five-barrel stainless hinges', 'Anti-glare interior tint']::text[], NULL,
  false, false, true, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80', 'Solstice Polarized Sunglasses', true, 0 FROM public.products WHERE slug = 'solstice-polarized-sunglasses' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 27, 5 FROM public.products WHERE slug = 'solstice-polarized-sunglasses' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 27, 0, 27, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'solstice-polarized-sunglasses' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-03-V1', 'Tortoise Amber', '#9A5B25', NULL FROM public.products WHERE slug = 'solstice-polarized-sunglasses' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-03-V2', 'Jet Obsidian', '#1E1E24', NULL FROM public.products WHERE slug = 'solstice-polarized-sunglasses' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'structured-canvas-tote-bag', 'NX-FA-04', 'Marais Structured Canvas Tote',
  (SELECT id FROM public.categories WHERE slug = 'fashion'),
  (SELECT id FROM public.brands WHERE slug = 'atelier-nine'),
  'Minimalist heavy-waxed canvas tote with full-grain leather handles, padded 15-inch laptop sleeve, and magnetic top closure.', 472000, 624000, 4.8, 334,
  ARRAY['bag', 'tote', 'canvas', 'everyday', 'accessories']::text[], '{"Dimensions":"40 × 32 × 13 cm","Material":"16oz Waxed Cotton + Leather","Laptop Fit":"Up to 15.6 inches","Weight":"620 g"}'::jsonb, ARRAY['Internal bottle holder', 'Zippered valuables pocket', 'Water-repellent base']::text[], NULL,
  true, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80', 'Marais Structured Canvas Tote', true, 0 FROM public.products WHERE slug = 'structured-canvas-tote-bag' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 19, 5 FROM public.products WHERE slug = 'structured-canvas-tote-bag' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 19, 0, 19, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'structured-canvas-tote-bag' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-04-V1', 'Cognac Brown', '#A4643E', NULL FROM public.products WHERE slug = 'structured-canvas-tote-bag' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-04-V2', 'Espresso', '#3B2F2F', NULL FROM public.products WHERE slug = 'structured-canvas-tote-bag' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-04-V3', 'Ivory Natural', '#F3ECE1', NULL FROM public.products WHERE slug = 'structured-canvas-tote-bag' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'heritage-denim-utility-jacket', 'NX-FA-05', 'Heritage Denim Utility Jacket',
  (SELECT id FROM public.categories WHERE slug = 'fashion'),
  (SELECT id FROM public.brands WHERE slug = 'velox-wear'),
  'Structured selvedge-inspired denim jacket tailored with contrast stitching, deep patch pockets, and brushed brass hardware.', 1032000, 1352000, 4.6, 187,
  ARRAY['jacket', 'denim', 'outerwear', 'fashion', 'classic']::text[], '{"Fabric":"13oz Organic Cotton Denim","Hardware":"Antique Brass Buttons","Fit":"Tailored Boxy"}'::jsonb, ARRAY['Four utility pockets', 'Adjustable waist tabs', 'Softenzyme rinse finish']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80', 'Heritage Denim Utility Jacket', true, 0 FROM public.products WHERE slug = 'heritage-denim-utility-jacket' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 0, 5 FROM public.products WHERE slug = 'heritage-denim-utility-jacket' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 0, 0, 0, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'heritage-denim-utility-jacket' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-05-V1', NULL, NULL, 'S' FROM public.products WHERE slug = 'heritage-denim-utility-jacket' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-05-V2', NULL, NULL, 'M' FROM public.products WHERE slug = 'heritage-denim-utility-jacket' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-05-V3', NULL, NULL, 'L' FROM public.products WHERE slug = 'heritage-denim-utility-jacket' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-FA-05-V4', NULL, NULL, 'XL' FROM public.products WHERE slug = 'heritage-denim-utility-jacket' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'glow-ceramic-table-lamp', 'NX-HL-01', 'Halo Ceramic Table Lamp',
  (SELECT id FROM public.categories WHERE slug = 'home-living'),
  (SELECT id FROM public.brands WHERE slug = 'forma-home'),
  'Sculptural matte ceramic base topped with a pleated linen shade that casts a warm, glare-free glow across desks, nightstands, and reading nooks.', 712000, 952000, 4.9, 386,
  ARRAY['lamp', 'lighting', 'ceramic', 'decor', 'home']::text[], '{"Height":"36 cm","Bulb Included":"Warm LED 2700K Dimmable","Cord":"1.8m Braided Linen","Base Material":"Hand-glazed Stoneware"}'::jsonb, ARRAY['Touch dimmer switch', 'Energy-saving 6W LED', 'Scratch-free felt base']::text[], 'Popular Choice',
  true, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80', 'Halo Ceramic Table Lamp', true, 0 FROM public.products WHERE slug = 'glow-ceramic-table-lamp' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 14, 5 FROM public.products WHERE slug = 'glow-ceramic-table-lamp' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 14, 0, 14, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'glow-ceramic-table-lamp' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-HL-01-V1', 'Terracotta', '#FF7043', NULL FROM public.products WHERE slug = 'glow-ceramic-table-lamp' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-HL-01-V2', 'Chalk White', '#F6F3ED', NULL FROM public.products WHERE slug = 'glow-ceramic-table-lamp' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-HL-01-V3', 'Soft Sage', '#88C4B0', NULL FROM public.products WHERE slug = 'glow-ceramic-table-lamp' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'terracotta-sculpted-vase-set', 'NX-HL-02', 'Sol Sculpted Ceramic Vase Set',
  (SELECT id FROM public.categories WHERE slug = 'home-living'),
  (SELECT id FROM public.brands WHERE slug = 'forma-home'),
  'Trio of organic minimalist stoneware vases finished in warm earthy tones — designed to elevate dried botanicals or stand as modern shelf art.', 432000, 576000, 4.8, 245,
  ARRAY['vase', 'ceramic', 'decor', 'minimalist', 'shelf']::text[], '{"Set Size":"3 Complementary Vases","Heights":"14 cm, 19 cm, 25 cm","Finish":"Waterproof Matte Glaze"}'::jsonb, ARRAY['Safe for fresh water', 'Handcrafted variation', 'Gift-ready recycled box']::text[], NULL,
  false, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80', 'Sol Sculpted Ceramic Vase Set', true, 0 FROM public.products WHERE slug = 'terracotta-sculpted-vase-set' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 29, 5 FROM public.products WHERE slug = 'terracotta-sculpted-vase-set' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 29, 0, 29, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'terracotta-sculpted-vase-set' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'waffle-organic-throw-blanket', 'NX-HL-03', 'CloudWeave Waffle Throw Blanket',
  (SELECT id FROM public.categories WHERE slug = 'home-living'),
  (SELECT id FROM public.brands WHERE slug = 'haven-goods'),
  'Breathable honeycomb-weave cotton throw dyed in sunlit hues. Soft enough for movie nights, structured enough to drape cleanly over a sofa.', 496000, 656000, 4.7, 312,
  ARRAY['blanket', 'throw', 'cozy', 'cotton', 'living room']::text[], '{"Size":"130 × 170 cm","Material":"100% Combed Organic Cotton","Weave":"Heavy Honeycomb Waffle"}'::jsonb, ARRAY['Machine washable', 'OEKO-TEX certified dye', 'Tassel-finished edges']::text[], NULL,
  false, true, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80', 'CloudWeave Waffle Throw Blanket', true, 0 FROM public.products WHERE slug = 'waffle-organic-throw-blanket' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 38, 5 FROM public.products WHERE slug = 'waffle-organic-throw-blanket' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 38, 0, 38, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'waffle-organic-throw-blanket' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-HL-03-V1', 'Warm Apricot', '#F4A261', NULL FROM public.products WHERE slug = 'waffle-organic-throw-blanket' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-HL-03-V2', 'Oatmeal', '#E6DCCB', NULL FROM public.products WHERE slug = 'waffle-organic-throw-blanket' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-HL-03-V3', 'Mint Eucalyptus', '#78DCC2', NULL FROM public.products WHERE slug = 'waffle-organic-throw-blanket' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'velvet-accent-lounge-chair', 'NX-HL-04', 'Boho Curve Accent Chair',
  (SELECT id FROM public.categories WHERE slug = 'home-living'),
  (SELECT id FROM public.brands WHERE slug = 'nordic-nest'),
  'Compact mid-century lounge chair with enveloping curved backrest, stain-resistant bouclé upholstery, and solid oak tapered legs.', 2392000, 3112000, 4.9, 158,
  ARRAY['chair', 'furniture', 'lounge', 'living room', 'design']::text[], '{"Dimensions":"74 × 71 × 78 cm","Frame":"FSC Solid Oak","Max Load":"150 kg","Assembly":"10-minute tool-free legs"}'::jsonb, ARRAY['High-resilience seat foam', 'Non-slip floor glides', 'Spill-resistant weave']::text[], NULL,
  true, false, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80', 'Boho Curve Accent Chair', true, 0 FROM public.products WHERE slug = 'velvet-accent-lounge-chair' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 6, 5 FROM public.products WHERE slug = 'velvet-accent-lounge-chair' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 6, 0, 6, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'velvet-accent-lounge-chair' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'amber-soy-scented-candle', 'NX-HL-05', 'Cedar & Citrus Apothecary Candle',
  (SELECT id FROM public.categories WHERE slug = 'home-living'),
  (SELECT id FROM public.brands WHERE slug = 'haven-goods'),
  'Hand-poured soy wax candle blending bright bergamot peel, smoked cedarwood, and soft amber in a reusable amber glass vessel.', 256000, 320000, 4.8, 492,
  ARRAY['candle', 'scent', 'home decor', 'gift', 'aromatherapy']::text[], '{"Burn Time":"55 Hours","Wax":"100% Natural Soy + Coconut","Weight":"240 g / 8.5 oz","Wick":"Lead-free Braided Cotton"}'::jsonb, ARRAY['Clean soot-free burn', 'Essential oil infused', 'Reusable glass jar']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=80', 'Cedar & Citrus Apothecary Candle', true, 0 FROM public.products WHERE slug = 'amber-soy-scented-candle' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 60, 5 FROM public.products WHERE slug = 'amber-soy-scented-candle' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 60, 0, 60, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'amber-soy-scented-candle' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'vitamin-c-glow-serum', 'NX-BT-01', 'Radiance C+ Botanical Serum',
  (SELECT id FROM public.categories WHERE slug = 'beauty'),
  (SELECT id FROM public.brands WHERE slug = 'bloom-ritual'),
  'Concentrated 15% stabilized vitamin C serum paired with niacinamide and plant squalane for visibly brighter, hydrated, glass-smooth skin.', 352000, 464000, 4.9, 785,
  ARRAY['skincare', 'serum', 'vitamin c', 'glow', 'beauty']::text[], '{"Volume":"30 ml / 1.0 fl oz","Key Actives":"15% Vitamin C, Niacinamide","Skin Type":"All Skin Types","Formula":"Vegan & Fragrance-Free"}'::jsonb, ARRAY['Dermatologist tested', 'UV-protective amber dropper', 'Fast-absorbing gel finish']::text[], 'Best Seller',
  true, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80', 'Radiance C+ Botanical Serum', true, 0 FROM public.products WHERE slug = 'vitamin-c-glow-serum' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 42, 5 FROM public.products WHERE slug = 'vitamin-c-glow-serum' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 42, 0, 42, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'vitamin-c-glow-serum' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'botanical-eau-de-parfum', 'NX-BT-02', 'Solène No. 04 Eau de Parfum',
  (SELECT id FROM public.categories WHERE slug = 'beauty'),
  (SELECT id FROM public.brands WHERE slug = 'maison-nori'),
  'Modern gender-neutral fragrance opening with crisp pear and neroli, unfolding into jasmine tea, white musk, and warm sandalwood.', 688000, 896000, 4.8, 364,
  ARRAY['perfume', 'fragrance', 'scent', 'luxury', 'beauty']::text[], '{"Volume":"50 ml / 1.7 fl oz","Concentration":"Eau de Parfum (20%)","Top Notes":"Pear, Bergamot, Neroli","Base Notes":"Sandalwood, White Musk"}'::jsonb, ARRAY['8+ hour wear time', 'Cruelty-free ingredients', 'Refillable glass bottle']::text[], NULL,
  true, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80', 'Solène No. 04 Eau de Parfum', true, 0 FROM public.products WHERE slug = 'botanical-eau-de-parfum' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 16, 5 FROM public.products WHERE slug = 'botanical-eau-de-parfum' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 16, 0, 16, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'botanical-eau-de-parfum' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'barrier-repair-cloud-cream', 'NX-BT-03', 'HydroDew Barrier Cloud Cream',
  (SELECT id FROM public.categories WHERE slug = 'beauty'),
  (SELECT id FROM public.brands WHERE slug = 'bloom-ritual'),
  'Airy whipped moisturizer enriched with 5 ceramides and blue tansy to calm redness and lock in 72-hour bounce without heaviness.', 304000, 384000, 4.7, 410,
  ARRAY['moisturizer', 'cream', 'skincare', 'hydration', 'beauty']::text[], '{"Volume":"50 ml","Key Ingredients":"Ceramides, Hyaluronic Acid","Finish":"Satin Dewy"}'::jsonb, ARRAY['Non-comedogenic', 'Layers smoothly under SPF', 'Recyclable refill pod']::text[], NULL,
  false, true, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80', 'HydroDew Barrier Cloud Cream', true, 0 FROM public.products WHERE slug = 'barrier-repair-cloud-cream' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 33, 5 FROM public.products WHERE slug = 'barrier-repair-cloud-cream' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 33, 0, 33, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'barrier-repair-cloud-cream' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'rose-quartz-sculpt-kit', 'NX-BT-04', 'Luxe Rose Quartz Facial Tool Kit',
  (SELECT id FROM public.categories WHERE slug = 'beauty'),
  (SELECT id FROM public.brands WHERE slug = 'aura-skin'),
  'Natural stone gua sha and dual-ended cooling roller designed to boost circulation, relieve jaw tension, and enhance serum absorption.', 232000, 336000, 4.6, 229,
  ARRAY['tools', 'gua sha', 'beauty', 'self care', 'facial']::text[], '{"Material":"100% Brazilian Rose Quartz","Pieces":"Roller + Gua Sha + Travel Pouch"}'::jsonb, ARRAY['Squeak-free silicone joints', 'Naturally cooling stone', 'Quick-guide card included']::text[], NULL,
  false, false, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80', 'Luxe Rose Quartz Facial Tool Kit', true, 0 FROM public.products WHERE slug = 'rose-quartz-sculpt-kit' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 51, 5 FROM public.products WHERE slug = 'rose-quartz-sculpt-kit' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 51, 0, 51, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'rose-quartz-sculpt-kit' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'silk-sleep-hair-care-set', 'NX-BT-05', 'Velvet Repair Hair Oil Elixir',
  (SELECT id FROM public.categories WHERE slug = 'beauty'),
  (SELECT id FROM public.brands WHERE slug = 'maison-nori'),
  'Weightless camellia and argan oil elixir that tames frizz, shields against heat styling up to 230°C, and leaves a mirror shine.', 272000, 352000, 4.8, 301,
  ARRAY['haircare', 'oil', 'shine', 'beauty', 'styling']::text[], '{"Volume":"100 ml","Key Oils":"Argan, Camellia, Marula","Heat Protection":"Up to 230°C"}'::jsonb, ARRAY['Color-safe formula', 'Silicone-free lightweight drop', 'Subtle white fig aroma']::text[], NULL,
  false, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80', 'Velvet Repair Hair Oil Elixir', true, 0 FROM public.products WHERE slug = 'silk-sleep-hair-care-set' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 28, 5 FROM public.products WHERE slug = 'silk-sleep-hair-care-set' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 28, 0, 28, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'silk-sleep-hair-care-set' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'align-pro-cork-yoga-mat', 'NX-SF-01', 'AlignPro Grip Yoga Mat',
  (SELECT id FROM public.categories WHERE slug = 'sports-fitness'),
  (SELECT id FROM public.brands WHERE slug = 'flexcore'),
  'Extra-wide 6mm high-density eco mat with laser-etched alignment lines and a sweat-activated slip-free surface for yoga and pilates.', 512000, 672000, 4.9, 512,
  ARRAY['yoga', 'mat', 'fitness', 'pilates', 'wellness']::text[], '{"Dimensions":"185 × 68 cm","Thickness":"6 mm Joint Cushion","Material":"Natural Tree Rubber + PU","Weight":"2.4 kg"}'::jsonb, ARRAY['Zero-slip dry or wet', 'Alignment guide etching', 'Free cotton carry strap']::text[], NULL,
  true, true, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=80', 'AlignPro Grip Yoga Mat', true, 0 FROM public.products WHERE slug = 'align-pro-cork-yoga-mat' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 34, 5 FROM public.products WHERE slug = 'align-pro-cork-yoga-mat' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 34, 0, 34, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'align-pro-cork-yoga-mat' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-01-V1', 'Fresh Mint', '#78DCC2', NULL FROM public.products WHERE slug = 'align-pro-cork-yoga-mat' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-01-V2', 'Deep Navy', '#22223B', NULL FROM public.products WHERE slug = 'align-pro-cork-yoga-mat' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-01-V3', 'Coral Rose', '#FF789A', NULL FROM public.products WHERE slug = 'align-pro-cork-yoga-mat' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'hex-cast-iron-dumbbell-set', 'NX-SF-02', 'Apex Rubber Hex Dumbbells (Pair)',
  (SELECT id FROM public.categories WHERE slug = 'sports-fitness'),
  (SELECT id FROM public.brands WHERE slug = 'ironpulse'),
  'Ergonomically knurled chrome-handle dumbbells encased in odorless virgin rubber that protects floors and prevents rolling between sets.', 624000, 840000, 4.8, 398,
  ARRAY['weights', 'dumbbell', 'gym', 'strength', 'home workout']::text[], '{"Core":"Solid Cast Iron","Coating":"Low-Odor Virgin Rubber","Handle":"Contoured Diamond Knurl"}'::jsonb, ARRAY['Anti-roll hexagonal head', 'Noise-dampening drop', 'Rust-resistant grip']::text[], NULL,
  false, false, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=900&q=80', 'Apex Rubber Hex Dumbbells (Pair)', true, 0 FROM public.products WHERE slug = 'hex-cast-iron-dumbbell-set' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 15, 5 FROM public.products WHERE slug = 'hex-cast-iron-dumbbell-set' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 15, 0, 15, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'hex-cast-iron-dumbbell-set' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-02-V1', NULL, NULL, '5 kg pair' FROM public.products WHERE slug = 'hex-cast-iron-dumbbell-set' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-02-V2', NULL, NULL, '7.5 kg pair' FROM public.products WHERE slug = 'hex-cast-iron-dumbbell-set' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-02-V3', NULL, NULL, '10 kg pair' FROM public.products WHERE slug = 'hex-cast-iron-dumbbell-set' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-02-V4', NULL, NULL, '12.5 kg pair' FROM public.products WHERE slug = 'hex-cast-iron-dumbbell-set' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'velocity-insulated-sport-bottle', 'NX-SF-03', 'HydroPeak 32oz Insulated Flask',
  (SELECT id FROM public.categories WHERE slug = 'sports-fitness'),
  (SELECT id FROM public.brands WHERE slug = 'flexcore'),
  'Triple-wall vacuum stainless bottle keeping ice water crisp for 36 hours with a flip-straw sport lid and durable powder-coat finish.', 272000, 352000, 4.9, 688,
  ARRAY['bottle', 'hydration', 'fitness', 'travel', 'stainless']::text[], '{"Capacity":"946 ml / 32 oz","Cold Retention":"36 Hours","Hot Retention":"14 Hours","Material":"18/8 Food-Grade Steel"}'::jsonb, ARRAY['Leakproof flip straw', 'Dishwasher safe lid', 'Sweat-free exterior']::text[], 'Best Seller',
  false, true, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80', 'HydroPeak 32oz Insulated Flask', true, 0 FROM public.products WHERE slug = 'velocity-insulated-sport-bottle' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 62, 5 FROM public.products WHERE slug = 'velocity-insulated-sport-bottle' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 62, 0, 62, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'velocity-insulated-sport-bottle' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-03-V1', 'Mint Tide', '#78DCC2', NULL FROM public.products WHERE slug = 'velocity-insulated-sport-bottle' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-03-V2', 'Citrus Yellow', '#FFD84D', NULL FROM public.products WHERE slug = 'velocity-insulated-sport-bottle' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-03-V3', 'Electric Purple', '#7357FF', NULL FROM public.products WHERE slug = 'velocity-insulated-sport-bottle' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'fabric-resistance-loop-pack', 'NX-SF-04', 'PulseLoop Resistance Band Set',
  (SELECT id FROM public.categories WHERE slug = 'sports-fitness'),
  (SELECT id FROM public.brands WHERE slug = 'ironpulse'),
  'Five woven fabric resistance bands engineered to never roll, pinch, or snap — ideal for warmups, glute activation, and travel workouts.', 208000, 288000, 4.7, 445,
  ARRAY['resistance bands', 'workout', 'fitness', 'mobility', 'travel']::text[], '{"Levels":"Light to Extra Heavy (5 Bands)","Material":"Elastic Cotton Blend","Includes":"Mesh Carry Bag + Exercise Guide"}'::jsonb, ARRAY['Interior silicone grip strips', 'Washable & odor resistant', 'Color-coded tensions']::text[], NULL,
  false, false, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=900&q=80', 'PulseLoop Resistance Band Set', true, 0 FROM public.products WHERE slug = 'fabric-resistance-loop-pack' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 74, 5 FROM public.products WHERE slug = 'fabric-resistance-loop-pack' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 74, 0, 74, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'fabric-resistance-loop-pack' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'stride-speed-running-shoes', 'NX-SF-05', 'AeroPace Tempo Runners',
  (SELECT id FROM public.categories WHERE slug = 'sports-fitness'),
  (SELECT id FROM public.brands WHERE slug = 'velox-wear'),
  'Ultralight responsive running shoe with breathable engineered mesh, rocker sole geometry, and carbon-infused stability shank.', 1088000, 1400000, 4.8, 277,
  ARRAY['running', 'shoes', 'marathon', 'fitness', 'athletic']::text[], '{"Weight":"218 g (Size 9)","Stack Height":"36 / 28 mm","Cushion":"Nitrogen-Infused PEBA"}'::jsonb, ARRAY['Breathable mono-mesh upper', 'Reflective heel tab', 'Wet-road traction lugs']::text[], NULL,
  false, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80', 'AeroPace Tempo Runners', true, 0 FROM public.products WHERE slug = 'stride-speed-running-shoes' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 21, 5 FROM public.products WHERE slug = 'stride-speed-running-shoes' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 21, 0, 21, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'stride-speed-running-shoes' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-05-V1', NULL, NULL, 'US 7' FROM public.products WHERE slug = 'stride-speed-running-shoes' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-05-V2', NULL, NULL, 'US 8' FROM public.products WHERE slug = 'stride-speed-running-shoes' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-05-V3', NULL, NULL, 'US 9' FROM public.products WHERE slug = 'stride-speed-running-shoes' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-05-V4', NULL, NULL, 'US 10' FROM public.products WHERE slug = 'stride-speed-running-shoes' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-05-V5', NULL, NULL, 'US 11' FROM public.products WHERE slug = 'stride-speed-running-shoes' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-SF-05-V6', NULL, NULL, 'US 12' FROM public.products WHERE slug = 'stride-speed-running-shoes' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'volt75-mechanical-keyboard', 'NX-GM-01', 'Volt 75% Mechanical Keyboard',
  (SELECT id FROM public.categories WHERE slug = 'gaming'),
  (SELECT id FROM public.brands WHERE slug = 'keyforge'),
  'Gasket-mounted wireless mechanical keyboard with hot-swappable tactile switches, PBT double-shot keycaps, and a brushed rotary volume knob.', 1112000, 1432000, 4.9, 694,
  ARRAY['keyboard', 'mechanical', 'gaming', 'desk setup', 'wireless']::text[], '{"Layout":"75% Compact (81 Keys + Knob)","Connectivity":"2.4GHz / BT 5.3 / USB-C","Battery":"4000 mAh","Switches":"Hot-Swap Pre-Lubed Tactile"}'::jsonb, ARRAY['Silicone sound-dampening foam', 'Per-key RGB backlight', 'Win & Mac toggle switch']::text[], 'Best Seller',
  true, true, true, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80', 'Volt 75% Mechanical Keyboard', true, 0 FROM public.products WHERE slug = 'volt75-mechanical-keyboard' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 17, 5 FROM public.products WHERE slug = 'volt75-mechanical-keyboard' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 17, 0, 17, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'volt75-mechanical-keyboard' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-GM-01-V1', 'Cyber Indigo', '#5B45F5', NULL FROM public.products WHERE slug = 'volt75-mechanical-keyboard' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-GM-01-V2', 'Retro Cream', '#EDE7DC', NULL FROM public.products WHERE slug = 'volt75-mechanical-keyboard' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-GM-01-V3', 'Stealth Slate', '#2B2D42', NULL FROM public.products WHERE slug = 'volt75-mechanical-keyboard' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'phantom-wireless-gaming-mouse', 'NX-GM-02', 'Phantom Ultra-Light Mouse',
  (SELECT id FROM public.categories WHERE slug = 'gaming'),
  (SELECT id FROM public.brands WHERE slug = 'keyforge'),
  '54-gram symmetrical esports mouse armed with a 26,000 DPI optical sensor, optical zero-debounce switches, and pure PTFE skates.', 632000, 872000, 4.8, 421,
  ARRAY['mouse', 'gaming', 'wireless', 'esports', 'peripheral']::text[], '{"Weight":"54 g","Sensor":"26,000 DPI Optical","Polling Rate":"Up to 4000 Hz","Battery":"90 Hours"}'::jsonb, ARRAY['Zero honeycomb holes', 'Paracord charging cable', 'Onboard profile memory']::text[], NULL,
  false, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80', 'Phantom Ultra-Light Mouse', true, 0 FROM public.products WHERE slug = 'phantom-wireless-gaming-mouse' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 25, 5 FROM public.products WHERE slug = 'phantom-wireless-gaming-mouse' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 25, 0, 25, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'phantom-wireless-gaming-mouse' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'nova-pro-wireless-controller', 'NX-GM-03', 'Nova Pro Hall-Effect Controller',
  (SELECT id FROM public.categories WHERE slug = 'gaming'),
  (SELECT id FROM public.brands WHERE slug = 'arcadelab'),
  'Zero-drift wireless game controller featuring Hall-effect joysticks, programmable rear paddles, mechanical face buttons, and PC/Switch/Mobile support.', 552000, 712000, 4.8, 356,
  ARRAY['controller', 'gamepad', 'gaming', 'pc', 'wireless']::text[], '{"Sticks":"Magnetic Hall-Effect (Zero Drift)","Compatibility":"PC, Switch, iOS, Android","Battery":"28 Hours","Trigger Stops":"Dual-Stage Adjustable"}'::jsonb, ARRAY['Motion gyro support', 'Magnetic charging dock', 'Custom macro paddles']::text[], NULL,
  true, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=900&q=80', 'Nova Pro Hall-Effect Controller', true, 0 FROM public.products WHERE slug = 'nova-pro-wireless-controller' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 29, 5 FROM public.products WHERE slug = 'nova-pro-wireless-controller' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 29, 0, 29, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'nova-pro-wireless-controller' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-GM-03-V1', 'Electric Purple', '#7357FF', NULL FROM public.products WHERE slug = 'nova-pro-wireless-controller' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-GM-03-V2', 'Glacier White', '#F1F5F9', NULL FROM public.products WHERE slug = 'nova-pro-wireless-controller' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'hyperion-surround-gaming-headset', 'NX-GM-04', 'Hyperion 7.1 Gaming Headset',
  (SELECT id FROM public.categories WHERE slug = 'gaming'),
  (SELECT id FROM public.brands WHERE slug = 'soundcore-studio'),
  'Immersive spatial gaming headset with detachable broadcast-grade mic, breathable cooling gel cushions, and ultra-low 18ms wireless dongle.', 952000, 1192000, 4.7, 288,
  ARRAY['headset', 'gaming', 'mic', 'surround', 'audio']::text[], '{"Drivers":"50mm Neodymium","Latency":"18 ms 2.4GHz Wireless","Battery":"38 Hours","Mic":"Detachable Cardioid Boom"}'::jsonb, ARRAY['Cooling gel earpads', 'Sidetone monitoring dial', 'Multi-platform USB-C dongle']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=80', 'Hyperion 7.1 Gaming Headset', true, 0 FROM public.products WHERE slug = 'hyperion-surround-gaming-headset' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 20, 5 FROM public.products WHERE slug = 'hyperion-surround-gaming-headset' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 20, 0, 20, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'hyperion-surround-gaming-headset' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'prism-rgb-desk-setup-light', 'NX-GM-05', 'Spectrum Ambient Monitor Light Bar',
  (SELECT id FROM public.categories WHERE slug = 'gaming'),
  (SELECT id FROM public.brands WHERE slug = 'arcadelab'),
  'Glare-free asymmetric desk light paired with subtle rear bias RGB glow to reduce eye strain during late-night gaming and creative sessions.', 432000, 592000, 4.7, 197,
  ARRAY['desk light', 'gaming', 'rgb', 'setup', 'monitor']::text[], '{"Length":"45 cm Aluminum Bar","Color Temp":"2700K – 6500K","Control":"Wireless Desktop Puck"}'::jsonb, ARRAY['Zero screen glare', 'Rear ambient RGB modes', 'Auto-dimming sensor']::text[], NULL,
  false, false, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80', 'Spectrum Ambient Monitor Light Bar', true, 0 FROM public.products WHERE slug = 'prism-rgb-desk-setup-light' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 41, 5 FROM public.products WHERE slug = 'prism-rgb-desk-setup-light' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 41, 0, 41, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'prism-rgb-desk-setup-light' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'designing-everyday-magic-book', 'NX-BK-01', 'Designing Everyday Magic (Hardcover)',
  (SELECT id FROM public.categories WHERE slug = 'books-education'),
  (SELECT id FROM public.brands WHERE slug = 'atelier-press'),
  'A visually rich cloth-bound exploration of joyful industrial design, color psychology, and human-centered interfaces across 320 illustrated pages.', 304000, 384000, 4.9, 412,
  ARRAY['book', 'design', 'hardcover', 'inspiration', 'education']::text[], '{"Format":"Cloth Hardcover","Pages":"320 Full-Color Pages","Language":"English","Dimensions":"21 × 26 cm"}'::jsonb, ARRAY['Smyth-sewn flat binding', '200+ studio photographs', 'Ribbon bookmark']::text[], NULL,
  true, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80', 'Designing Everyday Magic (Hardcover)', true, 0 FROM public.products WHERE slug = 'designing-everyday-magic-book' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 39, 5 FROM public.products WHERE slug = 'designing-everyday-magic-book' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 39, 0, 39, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'designing-everyday-magic-book' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'modern-creative-habits-guide', 'NX-BK-02', 'Small Rituals, Deep Focus',
  (SELECT id FROM public.categories WHERE slug = 'books-education'),
  (SELECT id FROM public.brands WHERE slug = 'northstar-books'),
  'Practical workbook and guide to reclaiming creative attention, building sustainable routines, and finishing meaningful personal projects.', 176000, 224000, 4.8, 530,
  ARRAY['book', 'productivity', 'focus', 'self improvement', 'reading']::text[], '{"Format":"Softcover Trade Edition","Pages":"264 Pages","Paper":"100gsm Uncoated Cream"}'::jsonb, ARRAY['Weekly reflection prompts', 'Visual frameworks', 'Actionable case studies']::text[], NULL,
  false, true, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80', 'Small Rituals, Deep Focus', true, 0 FROM public.products WHERE slug = 'modern-creative-habits-guide' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 55, 5 FROM public.products WHERE slug = 'modern-creative-habits-guide' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 55, 0, 55, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'modern-creative-habits-guide' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'color-theory-pocket-atlas', 'NX-BK-03', 'The Chromatic Palette Atlas',
  (SELECT id FROM public.categories WHERE slug = 'books-education'),
  (SELECT id FROM public.brands WHERE slug = 'atelier-press'),
  'An indispensable desk reference featuring 600 curated color pairings with hex/CMYK codes for designers, illustrators, and brand builders.', 272000, 368000, 4.9, 289,
  ARRAY['book', 'color', 'art', 'reference', 'design']::text[], '{"Format":"Flexibound Lay-Flat","Pages":"240 Pages","Palettes":"600 Verified Combinations"}'::jsonb, ARRAY['Hex, RGB & CMYK values', 'Contrast ratio indicators', 'Historical mood notes']::text[], NULL,
  false, false, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80', 'The Chromatic Palette Atlas', true, 0 FROM public.products WHERE slug = 'color-theory-pocket-atlas' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 26, 5 FROM public.products WHERE slug = 'color-theory-pocket-atlas' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 26, 0, 26, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'color-theory-pocket-atlas' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'global-street-food-cookbook', 'NX-BK-04', 'Night Market: Global Street Kitchen',
  (SELECT id FROM public.categories WHERE slug = 'books-education'),
  (SELECT id FROM public.brands WHERE slug = 'harvest-print'),
  '85 approachable recipes drawn from Tokyo, Bangkok, Oaxaca, and Istanbul night markets — complete with vivid photography and pantry swaps.', 256000, 320000, 4.8, 341,
  ARRAY['cookbook', 'recipes', 'food', 'culture', 'books']::text[], '{"Format":"Wipe-Clean Hardcover","Pages":"288 Pages","Recipes":"85 Step-by-Step Dishes"}'::jsonb, ARRAY['Vegetarian & vegan flags', '30-minute weeknight index', 'Sauce master guide']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80', 'Night Market: Global Street Kitchen', true, 0 FROM public.products WHERE slug = 'global-street-food-cookbook' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 30, 5 FROM public.products WHERE slug = 'global-street-food-cookbook' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 30, 0, 30, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'global-street-food-cookbook' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'science-of-wonder-encyclopedia', 'NX-BK-05', 'Atlas of Modern Wonders',
  (SELECT id FROM public.categories WHERE slug = 'books-education'),
  (SELECT id FROM public.brands WHERE slug = 'northstar-books'),
  'Stunning illustrated compendium exploring space telescopes, biomimicry, renewable architecture, and ocean frontiers for curious minds of all ages.', 336000, 432000, 4.7, 176,
  ARRAY['science', 'education', 'illustrated', 'gift', 'books']::text[], '{"Format":"Oversized Hardcover","Pages":"304 Illustrated Pages","Reading Level":"Teens & Adults"}'::jsonb, ARRAY['Infographic fold-outs', 'Foil-stamped jacket', 'Archival matte stock']::text[], NULL,
  false, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80', 'Atlas of Modern Wonders', true, 0 FROM public.products WHERE slug = 'science-of-wonder-encyclopedia' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 22, 5 FROM public.products WHERE slug = 'science-of-wonder-encyclopedia' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 22, 0, 22, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'science-of-wonder-encyclopedia' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'architect-modular-building-blocks', 'NX-TH-01', 'Studio Loft Modular Building Kit',
  (SELECT id FROM public.categories WHERE slug = 'toys-hobbies'),
  (SELECT id FROM public.brands WHERE slug = 'brickcraft'),
  '1,240-piece architectural building set forming a sunlit creative loft complete with miniature plants, skylights, vinyl shelves, and warm LED accents.', 672000, 896000, 4.9, 428,
  ARRAY['blocks', 'building', 'hobby', 'creative', 'gift']::text[], '{"Pieces":"1,240 Precision Bricks","Recommended Age":"12+ Years","Assembled Size":"26 × 20 × 18 cm"}'::jsonb, ARRAY['Step-by-step illustrated book', 'Includes warm USB light kit', 'Display-worthy finish']::text[], 'Trending',
  true, true, true, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80', 'Studio Loft Modular Building Kit', true, 0 FROM public.products WHERE slug = 'architect-modular-building-blocks' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 19, 5 FROM public.products WHERE slug = 'architect-modular-building-blocks' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 19, 0, 19, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'architect-modular-building-blocks' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'vintage-wooden-chess-board', 'NX-TH-02', 'Artisan Walnut Strategy Chess Set',
  (SELECT id FROM public.categories WHERE slug = 'toys-hobbies'),
  (SELECT id FROM public.brands WHERE slug = 'playhouse-guild'),
  'Heirloom folding walnut and maple chess board paired with double-weighted Staunton pieces finished in satin lacquer.', 464000, 600000, 4.8, 234,
  ARRAY['chess', 'board game', 'wood', 'strategy', 'hobby']::text[], '{"Board Size":"38 × 38 cm Open","Material":"Solid Walnut & Maple","King Height":"7.6 cm"}'::jsonb, ARRAY['Magnetic piece slots', 'Velvet-lined storage tray', 'Felt-padded piece bases']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=900&q=80', 'Artisan Walnut Strategy Chess Set', true, 0 FROM public.products WHERE slug = 'vintage-wooden-chess-board' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 23, 5 FROM public.products WHERE slug = 'vintage-wooden-chess-board' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 23, 0, 23, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'vintage-wooden-chess-board' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'botanical-1000-piece-puzzle', 'NX-TH-03', 'Sunlit Conservatory 1000pc Puzzle',
  (SELECT id FROM public.categories WHERE slug = 'toys-hobbies'),
  (SELECT id FROM public.brands WHERE slug = 'wonderpress'),
  'Vibrant illustrated jigsaw puzzle printed with glare-free soy ink on extra-thick recycled chipboard with zero puzzle dust.', 208000, 272000, 4.8, 319,
  ARRAY['puzzle', 'hobby', 'relaxing', 'art', 'game']::text[], '{"Pieces":"1,000 Unique Cuts","Finished Size":"68 × 48 cm","Material":"100% Recycled Board"}'::jsonb, ARRAY['Linen matte anti-glare finish', 'Full-size reference poster', 'Resealable cotton bag']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&w=900&q=80', 'Sunlit Conservatory 1000pc Puzzle', true, 0 FROM public.products WHERE slug = 'botanical-1000-piece-puzzle' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 47, 5 FROM public.products WHERE slug = 'botanical-1000-piece-puzzle' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 47, 0, 47, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'botanical-1000-piece-puzzle' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'mini-instant-film-camera-kit', 'NX-TH-04', 'PopShot Instant Fun Camera',
  (SELECT id FROM public.categories WHERE slug = 'toys-hobbies'),
  (SELECT id FROM public.brands WHERE slug = 'snapjoy'),
  'Playful pastel instant camera with auto-exposure flash, built-in selfie mirror, and creative lens filters for capturing memories on the spot.', 712000, 920000, 4.7, 391,
  ARRAY['instant camera', 'photo', 'hobby', 'fun', 'gift']::text[], '{"Film Format":"Standard Instant Mini","Flash":"Auto Smart Exposure","Power":"USB-C Rechargeable"}'::jsonb, ARRAY['Selfie close-up mirror', 'Double-exposure mode', 'Wrist strap included']::text[], NULL,
  false, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80', 'PopShot Instant Fun Camera', true, 0 FROM public.products WHERE slug = 'mini-instant-film-camera-kit' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 24, 5 FROM public.products WHERE slug = 'mini-instant-film-camera-kit' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 24, 0, 24, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'mini-instant-film-camera-kit' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TH-04-V1', 'Sunshine Yellow', '#FFD84D', NULL FROM public.products WHERE slug = 'mini-instant-film-camera-kit' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TH-04-V2', 'Bubblegum Coral', '#FF789A', NULL FROM public.products WHERE slug = 'mini-instant-film-camera-kit' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TH-04-V3', 'Mint Fizz', '#78DCC2', NULL FROM public.products WHERE slug = 'mini-instant-film-camera-kit' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'watercolor-travel-studio-tin', 'NX-TH-05', 'Pocket Atelier Watercolor Tin',
  (SELECT id FROM public.categories WHERE slug = 'toys-hobbies'),
  (SELECT id FROM public.brands WHERE slug = 'paperloop'),
  'Artist-grade 24-pan watercolor set housed in a sleek enameled mixing tin with two sable-blend travel brushes and a linen cotton sketchbook.', 336000, 432000, 4.9, 274,
  ARRAY['art', 'watercolor', 'painting', 'hobby', 'diy']::text[], '{"Colors":"24 High-Pigment Half Pans","Case":"Fold-Out Mixing Tin","Extras":"2 Brushes + Cotton Pad"}'::jsonb, ARRAY['Lightfast vibrant pigments', 'Thumb ring for plein air', 'Refillable standard pans']::text[], NULL,
  false, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80', 'Pocket Atelier Watercolor Tin', true, 0 FROM public.products WHERE slug = 'watercolor-travel-studio-tin' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 35, 5 FROM public.products WHERE slug = 'watercolor-travel-studio-tin' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 35, 0, 35, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'watercolor-travel-studio-tin' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'barista-precision-espresso-maker', 'NX-KA-01', 'BrewCraft Compact Espresso Machine',
  (SELECT id FROM public.categories WHERE slug = 'kitchen-appliances'),
  (SELECT id FROM public.brands WHERE slug = 'brewcraft'),
  'Countertop-friendly 15-bar stainless espresso machine with rapid thermoblock heating, PID temperature stability, and commercial steam wand.', 2632000, 3352000, 4.9, 612,
  ARRAY['espresso', 'coffee', 'kitchen', 'appliance', 'barista']::text[], '{"Pressure":"15-Bar Italian Pump","Heat-Up Time":"3 Seconds Thermoblock","Water Tank":"1.4 L Removable","Portafilter":"58 mm Stainless"}'::jsonb, ARRAY['Micro-foam steam wand', 'Warming cup tray', 'Pre-infusion cycle']::text[], 'Best Seller',
  true, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=80', 'BrewCraft Compact Espresso Machine', true, 0 FROM public.products WHERE slug = 'barista-precision-espresso-maker' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 11, 5 FROM public.products WHERE slug = 'barista-precision-espresso-maker' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 11, 0, 11, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'barista-precision-espresso-maker' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-KA-01-V1', 'Brushed Steel', '#CBD5E1', NULL FROM public.products WHERE slug = 'barista-precision-espresso-maker' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-KA-01-V2', 'Matte Navy', '#22223B', NULL FROM public.products WHERE slug = 'barista-precision-espresso-maker' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-KA-01-V3', 'Sage Teal', '#0EA5A4', NULL FROM public.products WHERE slug = 'barista-precision-espresso-maker' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'matte-gooseneck-electric-kettle', 'NX-KA-02', 'Streamline Gooseneck Kettle',
  (SELECT id FROM public.categories WHERE slug = 'kitchen-appliances'),
  (SELECT id FROM public.brands WHERE slug = 'brewcraft'),
  'Precision pour-over electric kettle with degree-by-degree temperature dial, built-in brew stopwatch, and balanced counterweight handle.', 624000, 792000, 4.8, 382,
  ARRAY['kettle', 'pour over', 'tea', 'coffee', 'kitchen']::text[], '{"Capacity":"0.9 L","Temp Range":"40°C – 100°C Hold","Power":"1200W Quick Boil"}'::jsonb, ARRAY['60-minute keep-warm', 'Crisp OLED base dial', 'Drip-free precision spout']::text[], NULL,
  false, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80', 'Streamline Gooseneck Kettle', true, 0 FROM public.products WHERE slug = 'matte-gooseneck-electric-kettle' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 27, 5 FROM public.products WHERE slug = 'matte-gooseneck-electric-kettle' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 27, 0, 27, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'matte-gooseneck-electric-kettle' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'enameled-cast-iron-dutch-oven', 'NX-KA-03', 'Hearth 5.5qt Dutch Oven',
  (SELECT id FROM public.categories WHERE slug = 'kitchen-appliances'),
  (SELECT id FROM public.brands WHERE slug = 'culinara'),
  'Heirloom enameled cast-iron pot with self-basting lid spikes for crusty sourdough loaves, slow-simmered stews, and oven-to-table serving.', 952000, 1272000, 4.9, 478,
  ARRAY['cookware', 'dutch oven', 'baking', 'kitchen', 'cast iron']::text[], '{"Capacity":"5.5 Quarts / 5.2 L","Oven Safe":"Up to 260°C / 500°F","Cooktops":"Induction, Gas, Ceramic"}'::jsonb, ARRAY['Chip-resistant enamel', 'Brushed gold steel knob', 'Wide helper handles']::text[], NULL,
  false, false, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=80', 'Hearth 5.5qt Dutch Oven', true, 0 FROM public.products WHERE slug = 'enameled-cast-iron-dutch-oven' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 16, 5 FROM public.products WHERE slug = 'enameled-cast-iron-dutch-oven' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 16, 0, 16, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'enameled-cast-iron-dutch-oven' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-KA-03-V1', 'Spice Orange', '#FF7043', NULL FROM public.products WHERE slug = 'enameled-cast-iron-dutch-oven' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-KA-03-V2', 'Ocean Teal', '#0EA5A4', NULL FROM public.products WHERE slug = 'enameled-cast-iron-dutch-oven' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-KA-03-V3', 'Butter Yellow', '#FFD84D', NULL FROM public.products WHERE slug = 'enameled-cast-iron-dutch-oven' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'high-speed-smoothie-blender', 'NX-KA-04', 'Vortex Mini High-Speed Blender',
  (SELECT id FROM public.categories WHERE slug = 'kitchen-appliances'),
  (SELECT id FROM public.brands WHERE slug = 'aerokitchen'),
  'Compact 1000W countertop blender that crushes frozen fruit and ice in seconds, paired with two BPA-free grab-and-go travel tumblers.', 544000, 736000, 4.6, 304,
  ARRAY['blender', 'smoothie', 'kitchen', 'appliance', 'healthy']::text[], '{"Motor":"1000W Peak Copper Coil","Cups Included":"2 × 600 ml Tritan Cups","Blades":"6-Point Stainless Extractor"}'::jsonb, ARRAY['One-twist pulse start', 'Dishwasher safe cups', 'Non-slip suction feet']::text[], NULL,
  false, true, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=80', 'Vortex Mini High-Speed Blender', true, 0 FROM public.products WHERE slug = 'high-speed-smoothie-blender' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 32, 5 FROM public.products WHERE slug = 'high-speed-smoothie-blender' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 32, 0, 32, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'high-speed-smoothie-blender' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'speckled-stoneware-mug-set', 'NX-KA-05', 'Artisan Speckled Ceramic Mug Set',
  (SELECT id FROM public.categories WHERE slug = 'kitchen-appliances'),
  (SELECT id FROM public.brands WHERE slug = 'culinara'),
  'Set of four generously sized 14oz matte ceramic mugs with raw unglazed clay feet and ergonomic oversized handles.', 336000, 416000, 4.8, 261,
  ARRAY['mugs', 'ceramic', 'coffee', 'tea', 'tableware']::text[], '{"Set":"4 Mugs (410 ml each)","Material":"High-Fire Stoneware","Care":"Microwave & Dishwasher Safe"}'::jsonb, ARRAY['Heat-retaining thick wall', 'Stackable profile', 'Food-safe matte glaze']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80', 'Artisan Speckled Ceramic Mug Set', true, 0 FROM public.products WHERE slug = 'speckled-stoneware-mug-set' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 44, 5 FROM public.products WHERE slug = 'speckled-stoneware-mug-set' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 44, 0, 44, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'speckled-stoneware-mug-set' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'nomad-28l-weatherproof-backpack', 'NX-TR-01', 'Nomad 28L Commuter Backpack',
  (SELECT id FROM public.categories WHERE slug = 'travel-accessories'),
  (SELECT id FROM public.brands WHERE slug = 'roamgear'),
  'Weatherproof recycled ripstop backpack built with clamshell travel opening, suspended 16-inch laptop vault, and quick-access passport pocket.', 992000, 1272000, 4.9, 718,
  ARRAY['backpack', 'travel', 'laptop', 'commuter', 'waterproof']::text[], '{"Capacity":"28 Liters (Carry-On Ready)","Laptop Fit":"Up to 16 inches","Shell":"900D Recycled Weatherproof Nylon","Weight":"1.08 kg"}'::jsonb, ARRAY['Luggage pass-through strap', 'Hidden AirTag pocket', 'Contoured airflow back']::text[], 'Best Seller',
  true, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', 'Nomad 28L Commuter Backpack', true, 0 FROM public.products WHERE slug = 'nomad-28l-weatherproof-backpack' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 23, 5 FROM public.products WHERE slug = 'nomad-28l-weatherproof-backpack' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 23, 0, 23, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'nomad-28l-weatherproof-backpack' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TR-01-V1', 'Cobalt Blue', '#3B82F6', NULL FROM public.products WHERE slug = 'nomad-28l-weatherproof-backpack' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TR-01-V2', 'Night Ink', '#22223B', NULL FROM public.products WHERE slug = 'nomad-28l-weatherproof-backpack' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TR-01-V3', 'Sandstone', '#C8B8A2', NULL FROM public.products WHERE slug = 'nomad-28l-weatherproof-backpack' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'aero-hardshell-carry-on-spinner', 'NX-TR-02', 'Glide Cabin Hardshell Carry-On',
  (SELECT id FROM public.categories WHERE slug = 'travel-accessories'),
  (SELECT id FROM public.brands WHERE slug = 'roamgear'),
  'Featherlight German polycarbonate spinner suitcase with whisper-quiet 360° Hinomoto wheels, compression interior, and built-in TSA lock.', 1592000, 2072000, 4.8, 389,
  ARRAY['luggage', 'suitcase', 'carry on', 'travel', 'spinner']::text[], '{"Dimensions":"55 × 35 × 23 cm","Capacity":"41 Liters","Weight":"2.9 kg","Wheels":"360° Japanese Dual Spinner"}'::jsonb, ARRAY['TSA combination lock', 'Removable laundry bag', '4-stage telescopic handle']::text[], NULL,
  true, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=900&q=80', 'Glide Cabin Hardshell Carry-On', true, 0 FROM public.products WHERE slug = 'aero-hardshell-carry-on-spinner' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 14, 5 FROM public.products WHERE slug = 'aero-hardshell-carry-on-spinner' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 14, 0, 14, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'aero-hardshell-carry-on-spinner' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TR-02-V1', 'Sunshine', '#FFD84D', NULL FROM public.products WHERE slug = 'aero-hardshell-carry-on-spinner' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TR-02-V2', 'Sky Cobalt', '#3B82F6', NULL FROM public.products WHERE slug = 'aero-hardshell-carry-on-spinner' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-TR-02-V3', 'Obsidian', '#22223B', NULL FROM public.products WHERE slug = 'aero-hardshell-carry-on-spinner' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'leather-rfid-slim-cardholder', 'NX-TR-03', 'Apex Full-Grain Slim Wallet',
  (SELECT id FROM public.categories WHERE slug = 'travel-accessories'),
  (SELECT id FROM public.brands WHERE slug = 'atelier-nine'),
  'Pocket-disappearing RFID-shielded wallet crafted from vegetable-tanned leather with quick-pull tab for your 8 most-used cards.', 360000, 464000, 4.8, 412,
  ARRAY['wallet', 'leather', 'rfid', 'travel', 'everyday']::text[], '{"Capacity":"8 Cards + Flat Bills","Material":"Full-Grain Veg-Tan Leather","Protection":"RFID Blocking Lining"}'::jsonb, ARRAY['Ages with rich patina', 'Quick-draw pull ribbon', 'Gift box included']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80', 'Apex Full-Grain Slim Wallet', true, 0 FROM public.products WHERE slug = 'leather-rfid-slim-cardholder' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 53, 5 FROM public.products WHERE slug = 'leather-rfid-slim-cardholder' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 53, 0, 53, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'leather-rfid-slim-cardholder' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'weekend-duffle-weekender-bag', 'NX-TR-04', 'Drift 40L Canvas Weekender',
  (SELECT id FROM public.categories WHERE slug = 'travel-accessories'),
  (SELECT id FROM public.brands WHERE slug = 'roamgear'),
  'Structured getaway duffle with separate ventilated shoe garage, padded shoulder strap, and wide doctor-bag top opening.', 712000, 944000, 4.7, 254,
  ARRAY['duffle', 'weekender', 'travel', 'bag', 'luggage']::text[], '{"Capacity":"40 Liters","Material":"Waxed Twill + Vegan Trim","Pockets":"7 Organizer Compartments"}'::jsonb, ARRAY['Bottom shoe compartment', 'Trolley handle sleeve', 'Detachable crossbody strap']::text[], NULL,
  false, false, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80', 'Drift 40L Canvas Weekender', true, 0 FROM public.products WHERE slug = 'weekend-duffle-weekender-bag' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 20, 5 FROM public.products WHERE slug = 'weekend-duffle-weekender-bag' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 20, 0, 20, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'weekend-duffle-weekender-bag' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'cloud-memory-foam-travel-pillow', 'NX-TR-05', 'Lullaby Memory Foam Travel Pillow',
  (SELECT id FROM public.categories WHERE slug = 'travel-accessories'),
  (SELECT id FROM public.brands WHERE slug = 'haven-goods'),
  'Ergonomic chin-supporting neck pillow that compresses to half its size inside a sleek carabiner pouch for effortless long-haul flights.', 288000, 368000, 4.7, 339,
  ARRAY['pillow', 'flight', 'travel', 'comfort', 'accessories']::text[], '{"Core":"Cooling Gel Memory Foam","Cover":"Washable Bamboo Knit","Packed Size":"13 × 11 cm Pouch"}'::jsonb, ARRAY['Prevents head-bob tilt', 'Clips onto backpack', 'Includes earplugs']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80', 'Lullaby Memory Foam Travel Pillow', true, 0 FROM public.products WHERE slug = 'cloud-memory-foam-travel-pillow' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 48, 5 FROM public.products WHERE slug = 'cloud-memory-foam-travel-pillow' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 48, 0, 48, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'cloud-memory-foam-travel-pillow' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'layflat-dot-grid-linen-notebook', 'NX-ST-01', 'NoteCraft Linen Dot-Grid Journal',
  (SELECT id FROM public.categories WHERE slug = 'stationery'),
  (SELECT id FROM public.brands WHERE slug = 'paperloop'),
  'Bookcloth-wrapped A5 journal packed with 192 numbered 120gsm fountain-pen-friendly pages, subtle dot grid, and expandable rear pocket.', 192000, 240000, 4.9, 642,
  ARRAY['notebook', 'journal', 'dot grid', 'stationery', 'desk']::text[], '{"Size":"A5 (14.8 × 21 cm)","Pages":"192 Numbered Pages","Paper Weight":"120 GSM Ivory Archival","Binding":"180° Lay-Flat Thread Sewn"}'::jsonb, ARRAY['Zero fountain pen bleed', 'Two satin ribbon markers', 'Elastic closure band']::text[], 'Popular Choice',
  true, true, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=80', 'NoteCraft Linen Dot-Grid Journal', true, 0 FROM public.products WHERE slug = 'layflat-dot-grid-linen-notebook' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 84, 5 FROM public.products WHERE slug = 'layflat-dot-grid-linen-notebook' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 84, 0, 84, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'layflat-dot-grid-linen-notebook' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-ST-01-V1', 'Lavender Dusk', '#A855F7', NULL FROM public.products WHERE slug = 'layflat-dot-grid-linen-notebook' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-ST-01-V2', 'Buttercup', '#FFD84D', NULL FROM public.products WHERE slug = 'layflat-dot-grid-linen-notebook' ON CONFLICT (sku) DO NOTHING;
INSERT INTO public.product_variants (product_id, sku, color_name, color_hex, size) SELECT id, 'NX-ST-01-V3', 'Deep Navy', '#22223B', NULL FROM public.products WHERE slug = 'layflat-dot-grid-linen-notebook' ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'precision-brass-fountain-pen', 'NX-ST-02', 'Monolith Matte Fountain Pen',
  (SELECT id FROM public.categories WHERE slug = 'stationery'),
  (SELECT id FROM public.brands WHERE slug = 'paperloop'),
  'Weighted machined aluminum fountain pen equipped with a silky German fine nib and refillable ink converter for effortless daily writing.', 368000, 480000, 4.8, 287,
  ARRAY['pen', 'fountain pen', 'writing', 'stationery', 'gift']::text[], '{"Nib":"German Stainless Fine (0.5mm)","Body":"Anodized Brass & Aluminum","Refill":"Standard Converter + 2 Cartridges"}'::jsonb, ARRAY['Balanced non-slip grip', 'Magnetic snap cap', 'Presentation gift sleeve']::text[], NULL,
  false, false, true, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=900&q=80', 'Monolith Matte Fountain Pen', true, 0 FROM public.products WHERE slug = 'precision-brass-fountain-pen' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 31, 5 FROM public.products WHERE slug = 'precision-brass-fountain-pen' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 31, 0, 31, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'precision-brass-fountain-pen' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'modular-desk-organizer-tray', 'NX-ST-03', 'GridLine Walnut Desk Organizer',
  (SELECT id FROM public.categories WHERE slug = 'stationery'),
  (SELECT id FROM public.brands WHERE slug = 'forma-home'),
  'Tactile workstation caddy crafted from brushed aluminum and oiled walnut to keep pens, earbuds, notes, and cables neatly docked.', 416000, 544000, 4.7, 204,
  ARRAY['organizer', 'desk', 'workspace', 'stationery', 'wood']::text[], '{"Dimensions":"28 × 14 × 3.5 cm","Materials":"Solid Walnut + Cork Lining","Zones":"5 Modular Compartments"}'::jsonb, ARRAY['Soft cork inlay', 'Phone dock slot', 'Anti-slide silicone feet']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=900&q=80', 'GridLine Walnut Desk Organizer', true, 0 FROM public.products WHERE slug = 'modular-desk-organizer-tray' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 26, 5 FROM public.products WHERE slug = 'modular-desk-organizer-tray' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 26, 0, 26, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'modular-desk-organizer-tray' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'pastel-dual-brush-marker-set', 'NX-ST-04', 'ChromaPop 36 Dual-Tip Markers',
  (SELECT id FROM public.categories WHERE slug = 'stationery'),
  (SELECT id FROM public.brands WHERE slug = 'paperloop'),
  'Vibrant watercolor-style dual-tip pens featuring flexible brush nibs for lettering and ultra-fine 0.4mm liners for crisp sketching.', 232000, 312000, 4.8, 472,
  ARRAY['markers', 'pens', 'lettering', 'stationery', 'art']::text[], '{"Count":"36 Unique Colors","Ink":"Water-Based Odorless","Tips":"Brush (1-4mm) + Fine (0.4mm)"}'::jsonb, ARRAY['Blendable pigment flow', 'No-roll cap design', 'Clear snap travel case']::text[], 'Great Value',
  false, true, false, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=900&q=80', 'ChromaPop 36 Dual-Tip Markers', true, 0 FROM public.products WHERE slug = 'pastel-dual-brush-marker-set' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 59, 5 FROM public.products WHERE slug = 'pastel-dual-brush-marker-set' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 59, 0, 59, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'pastel-dual-brush-marker-set' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'undated-weekly-focus-planner', 'NX-ST-05', 'Horizon Undated Weekly Planner',
  (SELECT id FROM public.categories WHERE slug = 'stationery'),
  (SELECT id FROM public.brands WHERE slug = 'notecraft'),
  'Six-month productivity planner combining weekly time-blocking grids, habit trackers, and quarterly milestone reviews.', 224000, 280000, 4.7, 315,
  ARRAY['planner', 'productivity', 'weekly', 'stationery', 'calendar']::text[], '{"Duration":"6 Months Undated","Paper":"110 GSM Bright White","Size":"B5 Softcover Linen"}'::jsonb, ARRAY['Start any week of the year', 'Daily priority top-3', 'Sticker tab sheet']::text[], NULL,
  false, false, true, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80', 'Horizon Undated Weekly Planner', true, 0 FROM public.products WHERE slug = 'undated-weekly-focus-planner' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 41, 5 FROM public.products WHERE slug = 'undated-weekly-focus-planner' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 41, 0, 41, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'undated-weekly-focus-planner' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'ceramic-ultrasonic-aroma-diffuser', 'NX-HLW-01', 'MistStone Ceramic Aroma Diffuser',
  (SELECT id FROM public.categories WHERE slug = 'health-lifestyle'),
  (SELECT id FROM public.brands WHERE slug = 'calmcraft'),
  'Whisper-quiet matte porcelain diffuser filling rooms up to 400 sq ft with ultra-fine botanical mist and optional warm candlelight glow.', 464000, 608000, 4.9, 486,
  ARRAY['diffuser', 'aromatherapy', 'wellness', 'calm', 'lifestyle']::text[], '{"Runtime":"Up to 10 Hours Continuous","Coverage":"400 sq ft / 37 m²","Tank":"180 ml BPA-Free","Noise":"Under 22 dB"}'::jsonb, ARRAY['Auto shut-off when empty', 'Hand-finished matte sleeve', '3 timer intervals']::text[], NULL,
  true, true, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80', 'MistStone Ceramic Aroma Diffuser', true, 0 FROM public.products WHERE slug = 'ceramic-ultrasonic-aroma-diffuser' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 28, 5 FROM public.products WHERE slug = 'ceramic-ultrasonic-aroma-diffuser' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 28, 0, 28, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'ceramic-ultrasonic-aroma-diffuser' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'percussion-mini-recovery-massager', 'NX-HLW-02', 'PulseMini Deep Recovery Massager',
  (SELECT id FROM public.categories WHERE slug = 'health-lifestyle'),
  (SELECT id FROM public.brands WHERE slug = 'flexcore'),
  'Pocket-sized brushless percussion massager engineered to melt neck, shoulder, and post-workout soreness anywhere you travel.', 712000, 992000, 4.8, 538,
  ARRAY['recovery', 'massage', 'wellness', 'fitness', 'health']::text[], '{"Weight":"430 g","Speeds":"4 Intensity Levels (1600–3200 RPM)","Battery":"5 Hours per Charge","Attachments":"4 Silicone Heads"}'::jsonb, ARRAY['Ultra-quiet brushless motor', 'USB-C travel charging', 'Hard zip carrying case']::text[], 'Great Value',
  false, true, true, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80', 'PulseMini Deep Recovery Massager', true, 0 FROM public.products WHERE slug = 'percussion-mini-recovery-massager' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 18, 5 FROM public.products WHERE slug = 'percussion-mini-recovery-massager' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 18, 0, 18, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'percussion-mini-recovery-massager' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'organic-ceremonial-matcha-ritual', 'NX-HLW-03', 'Uji Ceremonial Matcha Ritual Set',
  (SELECT id FROM public.categories WHERE slug = 'health-lifestyle'),
  (SELECT id FROM public.brands WHERE slug = 'calmcraft'),
  'First-harvest shade-grown organic Uji matcha paired with a hand-carved bamboo whisk, scoop, and speckled ceramic bowl for calm daily focus.', 392000, 512000, 4.9, 369,
  ARRAY['matcha', 'tea', 'ritual', 'organic', 'health']::text[], '{"Matcha Tin":"40 g First Harvest Uji","Tools":"Bamboo Whisk, Scoop, Chawan Bowl","Grade":"Organic Ceremonial"}'::jsonb, ARRAY['Zero bitterness umami finish', 'Jitter-free L-theanine energy', 'Giftable kraft box']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80', 'Uji Ceremonial Matcha Ritual Set', true, 0 FROM public.products WHERE slug = 'organic-ceremonial-matcha-ritual' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 34, 5 FROM public.products WHERE slug = 'organic-ceremonial-matcha-ritual' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 34, 0, 34, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'organic-ceremonial-matcha-ritual' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'weighted-lavender-eye-mask', 'NX-HLW-04', 'DreamCloud Mulberry Silk Sleep Mask',
  (SELECT id FROM public.categories WHERE slug = 'health-lifestyle'),
  (SELECT id FROM public.brands WHERE slug = 'aura-skin'),
  '100% 22-momme mulberry silk blackout mask with contoured nose wing and gentle pressure beads to encourage deeper, uninterrupted sleep.', 272000, 352000, 4.8, 423,
  ARRAY['sleep', 'silk', 'mask', 'wellness', 'self care']::text[], '{"Fabric":"22-Momme Mulberry Silk","Strap":"Adjustable Silk-Wrapped Elastic","Light Block":"100% Total Blackout"}'::jsonb, ARRAY['Protects skin & lashes', 'Breathable temperature control', 'Travel pouch included']::text[], NULL,
  false, false, false, false, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80', 'DreamCloud Mulberry Silk Sleep Mask', true, 0 FROM public.products WHERE slug = 'weighted-lavender-eye-mask' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 52, 5 FROM public.products WHERE slug = 'weighted-lavender-eye-mask' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 52, 0, 52, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'weighted-lavender-eye-mask' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');

INSERT INTO public.products (slug, sku, name, category_id, brand_id, description, price_paise, original_price_paise, rating, review_count, tags, specifications, features, badge, is_featured, is_trending, is_new_arrival, is_deal, status)
VALUES (
  'sunrise-smart-wake-lamp', 'NX-HLW-05', 'DawnGlow Sunrise Alarm Clock',
  (SELECT id FROM public.categories WHERE slug = 'health-lifestyle'),
  (SELECT id FROM public.brands WHERE slug = 'calmcraft'),
  'Gentle circadian bedside lamp that gradually brightens over 30 minutes before your alarm, paired with nature soundscapes and soft sunset wind-down.', 592000, 784000, 4.7, 291,
  ARRAY['alarm clock', 'sunrise', 'sleep', 'lamp', 'wellness']::text[], '{"Brightness":"20 Warm Dimmable Levels","Sounds":"8 Ambient Nature Loops","Display":"Auto-Dimming Hidden LED"}'::jsonb, ARRAY['Simulated 30-min sunrise', 'Sunset sleep fade timer', 'Dual weekday/weekend alarms']::text[], NULL,
  false, false, true, true, 'active'
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.product_images (product_id, image_url, alt_text, is_primary, sort_order) SELECT id, 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80', 'DawnGlow Sunrise Alarm Clock', true, 0 FROM public.products WHERE slug = 'sunrise-smart-wake-lamp' AND NOT EXISTS (SELECT 1 FROM public.product_images pi WHERE pi.product_id = products.id AND pi.image_url = 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80');
INSERT INTO public.inventory (product_id, variant_id, quantity_available, low_stock_threshold) SELECT id, NULL, 21, 5 FROM public.products WHERE slug = 'sunrise-smart-wake-lamp' AND NOT EXISTS (SELECT 1 FROM public.inventory inv WHERE inv.product_id = products.id AND inv.variant_id IS NULL);
INSERT INTO public.inventory_movements (product_id, change_quantity, previous_quantity, new_quantity, reason, note) SELECT id, 21, 0, 21, 'seed', 'Initial development catalog seed' FROM public.products WHERE slug = 'sunrise-smart-wake-lamp' AND NOT EXISTS (SELECT 1 FROM public.inventory_movements im WHERE im.product_id = products.id AND im.reason = 'seed');