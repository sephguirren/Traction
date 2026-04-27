// app/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
// import { supabase } from '@/lib/supabase'; // Uncomment when ready

export default function LandingPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // TODO: Connect actual Supabase auth here later
    // const { error } = await supabase.auth.signInWithPassword({ email, password });
    // if (error) {
    //   setError(error.message);
    //   setLoading(false);
    //   return;
    // }
    
    // Simulate a brief loading state, then route to the dashboard
    setTimeout(() => {
      setLoading(false);
      router.push('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FE] p-6">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-indigo-600 mb-1">Welcome</h1>
            <h1 className="text-3xl font-bold text-indigo-600">back!</h1>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#E8EDFA] text-indigo-900 rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-400 placeholder-indigo-400 font-medium"
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full bg-[#E8EDFA] text-indigo-900 rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-400 placeholder-indigo-400 font-medium"
          />

          <div className="text-right">
            <a href="/forgot-password" className="text-sm text-indigo-500 font-medium hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-full py-4 transition-colors shadow-lg shadow-indigo-200 mt-4 disabled:opacity-70"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-8 font-medium">
          Don't have an account?{' '}
          <a href="/register" className="text-indigo-600 hover:underline font-bold">
            Create account.
          </a>
        </p>
      </div>
    </div>
  );
}