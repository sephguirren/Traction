'use client';
import React, { useState } from 'react';
import Link from 'next/link';
// import { supabase } from '@/lib/supabase';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    // const { error } = await supabase.auth.signUp({
    //   email,
    //   password,
    //   options: { data: { full_name: name } }
    // });
    
    // if (error) setMessage(error.message);
    // else setMessage('Check your email for the confirmation link!');
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FE] p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-indigo-600 mb-2">Create account</h1>
          <p className="text-indigo-400 font-medium">Start managing your tasks today.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {message && <p className="text-indigo-500 text-sm text-center">{message}</p>}
          
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-[#E8EDFA] text-indigo-900 rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-400 placeholder-indigo-400 font-medium"
          />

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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-full py-4 transition-colors shadow-lg shadow-indigo-200 mt-6 disabled:opacity-70"
          >
            {loading ? 'Creating...' : 'Sign up'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-8 font-medium">
          Already have an account?{' '}
          <Link href="/" className="text-indigo-600 hover:underline font-bold">
            Log in.
          </Link>
        </p>
      </div>
    </div>
  );
}