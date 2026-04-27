'use client';
import React, { useState } from 'react';
import Link from 'next/link';
// import { supabase } from '@/lib/supabase';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    // const { error } = await supabase.auth.resetPasswordForEmail(email, {
    //   redirectTo: 'http://localhost:3000/update-password', // Change for production
    // });
    
    // if (error) setMessage(error.message);
    // else setMessage('If an account exists, a reset link has been sent.');

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FE] p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-indigo-600 mb-2">Reset Password</h1>
          <p className="text-indigo-400 font-medium text-sm px-4">
            Enter your email and we'll send you a link to reset your password.
          </p>
        </div>

        <form onSubmit={handleReset} className="space-y-4">
          {message && <p className="text-indigo-600 text-sm text-center font-medium">{message}</p>}
          
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#E8EDFA] text-indigo-900 rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-400 placeholder-indigo-400 font-medium"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-full py-4 transition-colors shadow-lg shadow-indigo-200 mt-2 disabled:opacity-70"
          >
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
        </form>

        <div className="text-center mt-8">
          <Link href="/" className="text-indigo-500 font-bold hover:underline text-sm">
            ← Back to log in
          </Link>
        </div>
      </div>
    </div>
  );
}