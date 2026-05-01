"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Leaf, ArrowRight, Code } from 'lucide-react'; // Changed Github to Code

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, this just teleports you to the main dashboard
    router.push('/');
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
          <p className="text-neutral-400 text-sm">Enter your details to access your carbon dashboard.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              placeholder="you@college.edu"
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl p-4 outline-none focus:ring-2 focus:ring-purple-500 transition-all placeholder:text-neutral-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-2">Password</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="w-full bg-neutral-950 border border-neutral-800 text-white rounded-xl p-4 outline-none focus:ring-2 focus:ring-purple-500 transition-all placeholder:text-neutral-600"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 mt-4 group shadow-lg shadow-purple-900/20"
          >
            Sign In
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 mb-6 flex items-center gap-4 relative z-10">
          <div className="h-px bg-neutral-800 flex-1"></div>
          <span className="text-neutral-500 text-sm font-medium">OR</span>
          <div className="h-px bg-neutral-800 flex-1"></div>
        </div>

        <button type="button" className="w-full bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-white font-medium py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-3 relative z-10">
          <Code className="w-5 h-5" /> {/* Changed icon here as well */}
          Continue with GitHub
        </button>

      </div>
    </div>
  );
}