/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, Sparkles, AlertCircle, ArrowRight, UserPlus, ArrowLeft } from 'lucide-react';
import { UserProfile } from '../types';

interface SignupPageViewProps {
  onNavigate: (page: string) => void;
  onAuthSuccess: (user: UserProfile) => void;
}

export default function SignupPageView({ onNavigate, onAuthSuccess }: SignupPageViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name for credentials setup.');
      return;
    }

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Email address representation is invalid.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Confirm password field must match password field.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        onAuthSuccess(resData.user);
      } else {
        setError(resData.error || 'Registration failure. Email address might already be in use.');
      }
    } catch (err) {
      setError('Connection failure: Make sure the Node server auth layer is online.');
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
        className="relative w-full max-w-md bg-white border border-slate-100 rounded-3xl p-8 shadow-md overflow-hidden z-20 animate-enter"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {/* Logo / Greeting header */}
        <div className="flex flex-col items-center text-center justify-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-650 flex items-center justify-center shadow-md mb-3">
            <UserPlus className="w-5 h-5 text-white animate-bounce" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">
            Register Account
          </h2>
          <p className="text-xs text-slate-450 mt-1.5 max-w-xs font-mono font-bold uppercase tracking-wider leading-none">
            Enroll inside the TBC Creator Hub
          </p>
        </div>

        {/* Error message loggers */}
        {error && (
          <div className="flex gap-2 items-start p-3 bg-rose-50 border border-rose-100 text-rose-605 rounded-xl text-xs mb-5 font-semibold animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Registration form */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Display Username</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                id="signup-input-name"
                type="text"
                required
                placeholder="ankit77"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                id="signup-input-email"
                type="email"
                required
                placeholder="ankit@tbc.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Raw Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                id="signup-input-password"
                type="password"
                required
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                id="signup-input-confirm"
                type="password"
                required
                placeholder="Retype password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <button
            id="signup-btn-submit"
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 bg-gradient-to-r from-blue-600 to-indigo-650 hover:opacity-95 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Complete Registration</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* View togglers */}
        <div className="mt-8 text-center text-xs text-slate-400 font-bold">
          Already have an account?{' '}
          <button
            id="signup-toggle-login"
            onClick={() => onNavigate('login')}
            className="text-blue-600 hover:text-blue-550 underline cursor-pointer font-bold"
          >
            Sign In Instead
          </button>
        </div>
      </motion.div>
    </div>
  );
}
