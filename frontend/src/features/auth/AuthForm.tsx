import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';

interface Props {
  mode: 'login' | 'register';
}

const AuthForm: React.FC<Props> = ({ mode }) => {
  const router = useRouter();
  const { login, register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (isLogin) await login(email, password);
      else await register(email, password, name || undefined);
      router.push('/');
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl border border-gray-100 bg-white p-8 shadow-md"
      >
        <h1 className="mb-1 text-2xl font-semibold">{isLogin ? 'Welcome back' : 'Create your account'}</h1>
        <p className="mb-6 text-sm text-gray-500">
          {isLogin ? 'Log in to access your watchlist, portfolio and alerts.' : 'Sign up to save coins, track holdings and set price alerts.'}
        </p>

        {error && (
          <div className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</div>
        )}

        {!isLogin && (
          <label className="mb-4 block">
            <span className="mb-1 block text-sm font-medium text-gray-700">Name (optional)</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-gray-200 px-3 py-2 focus:border-black focus:outline-none"
              placeholder="Satoshi"
            />
          </label>
        )}

        <label className="mb-4 block">
          <span className="mb-1 block text-sm font-medium text-gray-700">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-200 px-3 py-2 focus:border-black focus:outline-none"
            placeholder="you@example.com"
          />
        </label>

        <label className="mb-6 block">
          <span className="mb-1 block text-sm font-medium text-gray-700">Password</span>
          <input
            type="password"
            required
            minLength={isLogin ? undefined : 8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-gray-200 px-3 py-2 focus:border-black focus:outline-none"
            placeholder={isLogin ? 'Your password' : 'At least 8 characters'}
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-black py-2.5 font-semibold text-white transition hover:bg-gray-800 disabled:opacity-60"
        >
          {submitting ? 'Please wait…' : isLogin ? 'Log in' : 'Sign up'}
        </button>

        <p className="mt-5 text-center text-sm text-gray-500">
          {isLogin ? (
            <>No account?{' '}<Link href="/register" className="font-semibold text-black hover:underline">Sign up</Link></>
          ) : (
            <>Already have an account?{' '}<Link href="/login" className="font-semibold text-black hover:underline">Log in</Link></>
          )}
        </p>
      </form>
    </div>
  );
};

export default AuthForm;
