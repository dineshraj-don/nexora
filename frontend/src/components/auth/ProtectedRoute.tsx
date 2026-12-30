import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAdmin = false,
}) => {
  const { user, isAdmin, loading, configured } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#7357FF]" />
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FFD84D]/35 text-[#22223B]">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-extrabold text-ink">
          Connect Supabase to Unlock This Page
        </h1>
        <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
          Copy <code className="rounded bg-surface-muted px-1.5 py-0.5">frontend/.env.example</code> to{' '}
          <code className="rounded bg-surface-muted px-1.5 py-0.5">frontend/.env.local</code> and add your{' '}
          <code className="rounded bg-surface-muted px-1.5 py-0.5">VITE_SUPABASE_URL</code> and{' '}
          <code className="rounded bg-surface-muted px-1.5 py-0.5">VITE_SUPABASE_ANON_KEY</code>.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-[#7357FF] px-6 py-3 text-sm font-bold text-white"
        >
          Back Home
        </Link>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/auth?next=${encodeURIComponent(location.pathname)}`} replace />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FF789A]/20 text-[#C93A62]">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-extrabold text-ink">Admin Access Required</h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Your account does not have the <code className="rounded bg-surface-muted px-1.5 py-0.5">admin</code> role in{' '}
          <code className="rounded bg-surface-muted px-1.5 py-0.5">public.user_roles</code>. Roles can only be granted server-side via SQL or service role.
        </p>
        <Link
          to="/account"
          className="mt-6 inline-flex rounded-full bg-[#22223B] dark:bg-[#7357FF] px-6 py-3 text-sm font-bold text-white"
        >
          Go to My Account
        </Link>
      </div>
    );
  }

  return <>{children}</>;
};
