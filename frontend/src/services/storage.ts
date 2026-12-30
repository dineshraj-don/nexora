import { requireSupabase } from '../lib/supabase';

export type StorageBucket =
  | 'product-images'
  | 'category-images'
  | 'brand-images'
  | 'profile-pictures';

const ALLOWED_TYPES: Record<StorageBucket, string[]> = {
  'product-images': ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
  'category-images': ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
  'brand-images': ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
  'profile-pictures': ['image/jpeg', 'image/png', 'image/webp'],
};

const MAX_SIZE_BYTES: Record<StorageBucket, number> = {
  'product-images': 5 * 1024 * 1024,
  'category-images': 5 * 1024 * 1024,
  'brand-images': 5 * 1024 * 1024,
  'profile-pictures': 2 * 1024 * 1024,
};

export function validateImageFile(bucket: StorageBucket, file: File): void {
  const allowed = ALLOWED_TYPES[bucket];
  if (!allowed.includes(file.type)) {
    throw new Error(`Invalid file type. Allowed: ${allowed.join(', ')}`);
  }
  const max = MAX_SIZE_BYTES[bucket];
  if (file.size > max) {
    throw new Error(`File is too large. Maximum size is ${Math.round(max / (1024 * 1024))} MB.`);
  }
}

export async function uploadImage(
  bucket: StorageBucket,
  file: File,
  folderPath?: string
): Promise<{ path: string; publicUrl: string }> {
  validateImageFile(bucket, file);
  const client = requireSupabase();
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const path = folderPath ? `${folderPath}/${safeName}` : safeName;

  const { error } = await client.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: true,
    contentType: file.type,
  });

  if (error) throw new Error(error.message);

  const { data } = client.storage.from(bucket).getPublicUrl(path);
  return { path, publicUrl: data.publicUrl };
}

export async function deleteImage(bucket: StorageBucket, path: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.storage.from(bucket).remove([path]);
  if (error) throw new Error(error.message);
}
