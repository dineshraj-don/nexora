-- ============================================================================
-- NEXORA E-Commerce Storage Buckets & Policies
-- Migration 0004: Product, Category, Brand & Profile Image Buckets
-- File size limit: 5MB, Allowed types: JPEG, PNG, WebP, AVIF
-- ============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('product-images', 'product-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('category-images', 'category-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('brand-images', 'brand-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('profile-pictures', 'profile-pictures', TRUE, 2097152, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public read access for all 4 buckets
CREATE POLICY "nexora_public_read_images"
  ON storage.objects FOR SELECT
  USING (bucket_id IN ('product-images', 'category-images', 'brand-images', 'profile-pictures'));

-- Admin-only upload/update/delete for catalog buckets
CREATE POLICY "nexora_admin_manage_catalog_images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id IN ('product-images', 'category-images', 'brand-images')
    AND public.is_admin()
  );

CREATE POLICY "nexora_admin_update_catalog_images"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id IN ('product-images', 'category-images', 'brand-images')
    AND public.is_admin()
  );

CREATE POLICY "nexora_admin_delete_catalog_images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id IN ('product-images', 'category-images', 'brand-images')
    AND public.is_admin()
  );

-- Authenticated users can upload/update/delete ONLY their own profile picture folder (<uid>/*)
CREATE POLICY "nexora_users_upload_own_avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'profile-pictures'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "nexora_users_update_own_avatar"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'profile-pictures'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "nexora_users_delete_own_avatar"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'profile-pictures'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
