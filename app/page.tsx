"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Leaf, ArrowRight, Code } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // This now sends you to the dashboard folder we just created
    router.push('/dashboard'); 
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex justify-center mb-8 relative z-10">
          <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl shadow-inner">
            <Leaf className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="text-center mb-10 relative z-10">
          <h1 className="text-2xl font-bold text-white tracking-tight mb-2">Welcome Back</h1>
          <p className="text-neutral-400 text-sm">Sign in to access your dashboard.</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          <input 
            type="email" required placeholder="Email Address"
            className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl p-4 outline-none focus:ring-2 focus:ring-purple-500"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" required placeholder="Password"
            className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl p-4 outline-none focus:ring-2 focus:ring-purple-500"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 group">
            Sign In
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
}