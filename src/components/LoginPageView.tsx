/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Sparkles, AlertCircle, ArrowRight, KeyRound, ArrowLeft } from 'lucide-react';
import { UserProfile } from '../types';

interface LoginPageViewProps {
  onNavigate: (page: string) => void;
  onAuthSuccess: (user: UserProfile) => void;
}

export default function LoginPageView({ onNavigate, onAuthSuccess }: LoginPageViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in both email and password input credentials.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        onAuthSuccess(resData.user);
      } else {
        setError(resData.error || 'Authentication failure: Verify your email and password.');
      }
    } catch (err) {
      setError('Connection failure: Make sure the Node server auth layer is online.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSimulate = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: 'takakhan766@gmail.com', password: 'password123' })
      });
      const resData = await response.json();
      if (response.ok && resData.success) {
        onAuthSuccess(resData.user);
      } else {
        setError(resData.error || 'Simulate Admin authentication failed.');
      }
    } catch (e) {
      setError('Connection failure simulating login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-24 relative overflow-hidden bg-slate-50 font-sans">
      {/* Decorative background glows */}
      <div className="absolute top-[10%] left-[-15%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-15%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Back button to public home */}
      <button 
        onClick={() => onNavigate('/')}
        className="absolute top-24 left-6 md:left-12 flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-slate-900 shadow-sm text-xs font-bold transition-all cursor-pointer hover:scale-103"
      >
        <ArrowLeft className="w-4 h-4" /> Go Back
      </button>

      <motion.div
        className="relative w-full max-w-md bg-white border border-slate-100 rounded-3xl p-8 shadow-md overflow-hidden z-20"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {/* Logo / Greeting header */}
        <div className="flex flex-col items-center text-center justify-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md mb-3">
            <KeyRound className="w-5 h-5 text-white animate-pulse" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">
            TBC Login Panel
          </h2>
          <p className="text-xs text-slate-400 mt-1.5 max-w-xs font-mono font-bold uppercase tracking-wider leading-none">
            Welcome to the secure creator portal
          </p>
        </div>

        {/* Error message loggers */}
        {error && (
          <div className="flex gap-2 items-start p-3 bg-rose-50 border border-rose-100 text-rose-605 rounded-xl text-xs mb-5 font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Credentials Form */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-1.55">
            <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                id="login-input-email"
                type="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="space-y-1.55">
            <div className="flex justify-between items-center">
              <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Password</label>
              <button
                id="login-btn-forgot"
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-[10px] text-blue-600 hover:text-blue-500 font-bold"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                id="login-input-password"
                type="password"
                required
                placeholder="******"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <button
            id="login-btn-submit"
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-gradient-to-r from-blue-600 to-indigo-650 hover:opacity-95 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In to Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Separator */}
        <div className="relative my-6 select-none">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100" />
          </div>
          <div className="relative flex justify-center text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">
            <span className="bg-white px-2.5">Instant play sandbox</span>
          </div>
        </div>

        {/* Google mock bypass button */}
        <button
          id="login-btn-sandbox"
          onClick={handleGoogleSimulate}
          className="w-full py-3 bg-blue-50 border border-blue-100 hover:bg-blue-100 hover:border-blue-200 rounded-xl text-xs font-bold text-blue-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-blue-500" />
          <span>Bypass with Default Admin</span>
        </button>

        {/* View togglers */}
        <div className="mt-8 text-center text-xs text-slate-400 font-bold">
          Don't have an account?{' '}
          <button
            id="login-toggle-signup"
            onClick={() => onNavigate('signup')}
            className="text-blue-600 hover:text-blue-500 underline cursor-pointer font-bold"
          >
            Register Now
          </button>
        </div>
      </motion.div>
    </div>
  );
}
