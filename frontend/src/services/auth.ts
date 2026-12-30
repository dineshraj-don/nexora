import { requireSupabase } from '../lib/supabase';
import type { AddressRow, ProfileRow, UserRole } from '../types/database';

export async function fetchProfile(userId: string): Promise<ProfileRow | null> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateProfile(
  userId: string,
  updates: { full_name?: string; phone?: string | null; avatar_url?: string | null }
): Promise<ProfileRow> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function fetchUserRoles(userId: string): Promise<UserRole[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('user_roles')
    .select('role')
    .eq('user_id', userId);
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => r.role as UserRole);
}

export async function fetchAddresses(userId: string): Promise<AddressRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from('addresses')
    .select('*')
    .eq('user_id', userId)
    .order('is_default', { ascending: false })
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createAddress(
  userId: string,
  payload: Omit<AddressRow, 'id' | 'user_id' | 'created_at' | 'updated_at'>
): Promise<AddressRow> {
  const client = requireSupabase();
  if (payload.is_default) {
    await client.from('addresses').update({ is_default: false }).eq('user_id', userId);
  }
  const { data, error } = await client
    .from('addresses')
    .insert({ ...payload, user_id: userId })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateAddress(
  addressId: string,
  userId: string,
  payload: Partial<Omit<AddressRow, 'id' | 'user_id' | 'created_at' | 'updated_at'>>
): Promise<AddressRow> {
  const client = requireSupabase();
  if (payload.is_default) {
    await client.from('addresses').update({ is_default: false }).eq('user_id', userId);
  }
  const { data, error } = await client
    .from('addresses')
    .update(payload)
    .eq('id', addressId)
    .eq('user_id', userId)
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteAddress(addressId: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('addresses').delete().eq('id', addressId);
  if (error) throw new Error(error.message);
}
