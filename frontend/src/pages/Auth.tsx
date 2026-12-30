import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, KeyRound, Loader2, LogIn, Mail, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

type AuthMode = 'login' | 'register' | 'forgot' | 'reset';

export const Auth: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialMode = (searchParams.get('mode') as AuthMode) || 'login';
  const nextPath = searchParams.get('next') || '/account';
  const verified = searchParams.get('verified') === '1';

  const { signIn, signUp, requestPasswordReset, updatePassword, configured } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(
    verified ? 'Your email has been verified! You can now sign in.' : null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setSubmitting(true);

    try {
      if (mode === 'login') {
        await signIn(email, password);
        showToast('Signed in to NEXORA!', 'success');
        navigate(nextPath, { replace: true });
      } else if (mode === 'register') {
        if (password.length < 6) {
          throw new Error('Password must be at least 6 characters.');
        }
        const { needsVerification } = await signUp(email, password, fullName);
        if (needsVerification) {
          setInfo(
            'Account created! Please check your inbox and verify your email before signing in.'
          );
          setMode('login');
        } else {
          showToast('Welcome to NEXORA!', 'success');
          navigate(nextPath, { replace: true });
        }
      } else if (mode === 'forgot') {
        await requestPasswordReset(email);
        setInfo('Password reset link sent! Check your email inbox.');
      } else if (mode === 'reset') {
        if (password.length < 6) throw new Error('New password must be at least 6 characters.');
        await updatePassword(password);
        showToast('Password updated successfully!', 'success');
        navigate('/account', { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
      <div className="rounded-[2.25rem] border border-line bg-surface p-7 sm:p-9 shadow-xl">
        <div className="text-center mb-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7357FF] text-white shadow-md shadow-[#7357FF]/25">
            {mode === 'login' && <LogIn className="h-5 w-5" />}
            {mode === 'register' && <UserPlus className="h-5 w-5" />}
            {(mode === 'forgot' || mode === 'reset') && <KeyRound className="h-5 w-5" />}
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-ink">
            {mode === 'login' && 'Welcome Back'}
            {mode === 'register' && 'Create Account'}
            {mode === 'forgot' && 'Forgot Password'}
            {mode === 'reset' && 'Set New Password'}
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            {mode === 'login' && 'Sign in with your Supabase NEXORA account.'}
            {mode === 'register' && 'Sync your cart, wishlist, orders, and addresses.'}
            {mode === 'forgot' && 'We will email you a secure password reset link.'}
            {mode === 'reset' && 'Choose a strong password for your account.'}
          </p>
        </div>

        {!configured && (
          <div className="mb-5 rounded-2xl border border-[#FFD84D] bg-[#FFD84D]/20 p-3.5 text-xs font-medium text-ink">
            <strong>Setup required:</strong> Copy <code>frontend/.env.example</code> to{' '}
            <code>frontend/.env.local</code> and add your Supabase URL and Anon Key to enable live auth.
          </div>
        )}

        {error && (
          <div className="mb-4 flex items-start gap-2 rounded-2xl bg-[#FF789A]/18 px-4 py-3 text-xs font-semibold text-[#C93A62]">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {info && (
          <div className="mb-4 flex items-start gap-2 rounded-2xl bg-[#78DCC2]/25 px-4 py-3 text-xs font-semibold text-[#147A63] dark:text-[#78DCC2]">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{info}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Dinesh Raj"
                className="w-full rounded-2xl border border-line bg-surface-muted/50 px-4 py-3 text-sm font-medium outline-none focus:border-[#7357FF]"
              />
            </div>
          )}

          {mode !== 'reset' && (
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-secondary" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-line bg-surface-muted/50 pl-10 pr-4 py-3 text-sm font-medium outline-none focus:border-[#7357FF]"
                />
              </div>
            </div>
          )}

          {(mode === 'login' || mode === 'register' || mode === 'reset') && (
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5">
                {mode === 'reset' ? 'New Password' : 'Password'}
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-line bg-surface-muted/50 px-4 py-3 text-sm font-medium outline-none focus:border-[#7357FF]"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !configured}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#7357FF] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7357FF]/25 hover:bg-[#5E42F3] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === 'login' && 'Sign In'}
            {mode === 'register' && 'Create Account'}
            {mode === 'forgot' && 'Send Reset Link'}
            {mode === 'reset' && 'Update Password'}
          </button>
        </form>

        <div className="mt-6 flex flex-col gap-2 text-center text-xs font-semibold text-ink-secondary">
          {mode === 'login' && (
            <>
              <button
                type="button"
                onClick={() => { setError(null); setMode('forgot'); }}
                className="hover:text-[#7357FF] cursor-pointer"
              >
                Forgot your password?
              </button>
              <p>
                New to NEXORA?{' '}
                <button
                  type="button"
                  onClick={() => { setError(null); setMode('register'); }}
                  className="text-[#7357FF] hover:underline cursor-pointer"
                >
                  Create an account
                </button>
              </p>
            </>
          )}
          {(mode === 'register' || mode === 'forgot') && (
            <button
              type="button"
              onClick={() => { setError(null); setMode('login'); }}
              className="text-[#7357FF] hover:underline cursor-pointer"
            >
              Back to Sign In
            </button>
          )}
          <Link to="/" className="pt-2 text-ink-secondary/75 hover:text-ink">
            ← Continue browsing as guest
          </Link>
        </div>
      </div>
    </div>
  );
};
