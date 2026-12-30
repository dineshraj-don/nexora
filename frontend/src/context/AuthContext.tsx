import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, requireSupabase, supabase } from '../lib/supabase';
import type { ProfileRow, UserRole } from '../types/database';
import { fetchProfile, fetchUserRoles } from '../services/auth';
import { mergeGuestCartIntoDb } from '../services/shopping';
import { safeReadStorage } from '../utils/format';
import type { CartItem } from '../types';
import { getProductById } from '../data/products';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: ProfileRow | null;
  roles: UserRole[];
  isAdmin: boolean;
  loading: boolean;
  configured: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ needsVerification: boolean }>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  updatePassword: (newPassword: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const loadUserMeta = useCallback(async (u: User | null) => {
    if (!u || !isSupabaseConfigured) {
      setProfile(null);
      setRoles([]);
      return;
    }
    try {
      const [p, r] = await Promise.all([fetchProfile(u.id), fetchUserRoles(u.id)]);
      setProfile(p);
      setRoles(r);
    } catch {
      setProfile(null);
      setRoles([]);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      loadUserMeta(data.session?.user ?? null).finally(() => {
        if (mounted) setLoading(false);
      });
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      loadUserMeta(nextSession?.user ?? null);

      // Merge guest localStorage cart into Supabase after login
      if (event === 'SIGNED_IN' && nextSession?.user) {
        const guestItems = safeReadStorage<CartItem[]>('nexora-cart', []);
        if (guestItems.length > 0) {
          const mapped = guestItems.map((i) => ({
            product_id: i.productId,
            product_slug: getProductById(i.productId)?.slug,
            quantity: i.quantity,
            selected_color: i.selectedColor,
            selected_size: i.selectedSize,
          }));
          mergeGuestCartIntoDb(mapped).catch(() => {
            // Non-fatal if DB catalog isn't seeded yet
          });
        }
      }
    });

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, [loadUserMeta]);

  const signUp = useCallback(async (email: string, password: string, fullName: string) => {
    const client = requireSupabase();
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/auth?verified=1`,
      },
    });
    if (error) throw new Error(error.message);
    return { needsVerification: Boolean(data.user && !data.session) };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const client = requireSupabase();
    const { error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
  }, []);

  const signOut = useCallback(async () => {
    const client = requireSupabase();
    const { error } = await client.auth.signOut();
    if (error) throw new Error(error.message);
    setProfile(null);
    setRoles([]);
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    const client = requireSupabase();
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth?mode=reset`,
    });
    if (error) throw new Error(error.message);
  }, []);

  const updatePassword = useCallback(async (newPassword: string) => {
    const client = requireSupabase();
    const { error } = await client.auth.updateUser({ password: newPassword });
    if (error) throw new Error(error.message);
  }, []);

  const refreshProfile = useCallback(async () => {
    await loadUserMeta(user);
  }, [loadUserMeta, user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        roles,
        isAdmin: roles.includes('admin'),
        loading,
        configured: isSupabaseConfigured,
        signUp,
        signIn,
        signOut,
        requestPasswordReset,
        updatePassword,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
