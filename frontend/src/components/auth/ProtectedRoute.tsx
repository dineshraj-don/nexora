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
      <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FF789A]/20 text-[#C93A62]">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Admin Access Required</h1>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Your account (<strong className="text-ink">{user.email}</strong>) does not have the{' '}
          <code className="rounded bg-surface-muted px-1.5 py-0.5">admin</code> role yet.
          For security, customers cannot grant themselves admin access — run this once in your{' '}
          <strong>Supabase SQL Editor</strong>:
        </p>
        <pre className="text-left overflow-x-auto rounded-2xl bg-[#22223B] text-[#78DCC2] p-4 text-xs leading-relaxed">
{`INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users
WHERE email = '${user.email}'
ON CONFLICT (user_id, role) DO NOTHING;`}
        </pre>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-[#7357FF] px-6 py-3 text-sm font-bold text-white cursor-pointer"
          >
            I Ran the SQL — Refresh
          </button>
          <Link
            to="/account"
            className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-bold text-ink"
          >
            Go to My Account
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
