import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Loading from '@/components/ui/Loading';

/** Gate feature pages behind authentication with a friendly fallback. */
const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h2 className="text-2xl font-semibold">Sign in required</h2>
        <p className="text-gray-500">You need an account to view this page.</p>
        <div className="flex gap-3">
          <Link href="/login" className="rounded-md bg-black px-5 py-2 font-semibold text-white hover:bg-gray-800">Log in</Link>
          <Link href="/register" className="rounded-md border border-black px-5 py-2 font-semibold hover:bg-gray-100">Sign up</Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default RequireAuth;
