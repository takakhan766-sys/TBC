/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, KeyRound, Sparkles, AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserProfile) => void;
  initialMode?: 'login' | 'signup';
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, initialMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleModeSwitch = (newMode: 'login' | 'signup' | 'forgot') => {
    setMode(newMode);
    setError('');
    setSuccessMsg('');
  };

  const validateEmail = (val: string) => {
    return /\S+@\S+\.\S+/.test(val);
  };

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!validateEmail(email)) {
      setError('Please input a valid email address representation.');
      return;
    }

    if (mode !== 'forgot' && password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setError('Please input your Full Name for registration.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (mode === 'forgot') {
        setSuccessMsg(`A reset password sequence has been dispatched to ${email}. Check your spam folder.`);
      } else {
        // Authenticate user successfully
        const registeredUser: UserProfile = {
          id: `usr_${Math.random().toString(36).substring(2, 9)}`,
          name: mode === 'signup' ? fullName : email.split('@')[0],
          email: email,
          joinedAt: new Date().toISOString().split('T')[0],
          avatarUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(email)}`,
        };
        onAuthSuccess(registeredUser);
        onClose();
      }
    }, 1200);
  };

  const handleSimulatedGoogleLogin = () => {
    setError('');
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      const registeredUser: UserProfile = {
        id: 'usr_google_tok',
        name: 'Creator Expert',
        email: 'takakhan766@gmail.com', // Let's use user email from metadata so they can access Admin Panel directly!
        joinedAt: new Date().toISOString().split('T')[0],
        avatarUrl: `https://api.dicebear.com/7.x/pixel-art/svg?seed=creator-expert`,
      };
      onAuthSuccess(registeredUser);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Black backdrop overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        className="relative w-full max-w-md bg-[#0a0c14] border border-slate-800 rounded-3xl p-8 shadow-[0_0_50px_rgba(99,102,241,0.15)] overflow-hidden z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {/* Gradients */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Logo indicator */}
        <div className="flex flex-col items-center text-center justify-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/15 mb-3">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold font-sans text-slate-100">
            {mode === 'login' && 'Welcome to TBC'}
            {mode === 'signup' && 'Register Account'}
            {mode === 'forgot' && 'Reset Password'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {mode === 'login' && 'Unlock AI Graphics & Automatic Captions'}
            {mode === 'signup' && 'Start creating in seconds for Free'}
            {mode === 'forgot' && 'Regain control of your dashboard'}
          </p>
        </div>

        {/* Feedback indicators */}
        {error && (
          <div className="flex gap-2 items-start p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl text-xs mb-4">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex gap-2 items-start p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-xl text-xs mb-4 animate-pulse">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Inputs Form */}
        <form onSubmit={handleSimulatedSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div className="space-y-1.5Packed">
              <label className="text-slate-400 text-xs font-medium font-mono uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  id="auth-input-fullname"
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-950/60 rounded-xl border border-slate-800 text-slate-100 text-xs focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-slate-400 text-xs font-medium font-mono uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
              <input
                id="auth-input-email"
                type="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-950/60 rounded-xl border border-slate-800 text-slate-100 text-xs focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-slate-400 text-xs font-medium font-mono uppercase tracking-wider">Account Password</label>
                {mode === 'login' && (
                  <button
                    id="auth-btn-forgot-password"
                    type="button"
                    onClick={() => handleModeSwitch('forgot')}
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 font-mono"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                <input
                  id="auth-input-password"
                  type="password"
                  required
                  placeholder="******"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-950/60 rounded-xl border border-slate-800 text-slate-100 text-xs focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>
          )}

          <button
            id="auth-btn-submit"
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {mode === 'login' && 'Sign In to Account'}
                {mode === 'signup' && 'Register New Profile'}
                {mode === 'forgot' && 'Dispatch Password Check'}
              </>
            )}
          </button>
        </form>

        {/* Separator line */}
        {mode !== 'forgot' && (
          <>
            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-900" />
              </div>
              <div className="relative flex justify-center text-[10px] font-mono text-slate-600 uppercase">
                <span className="bg-[#0a0c14] px-2.5">Or Continue With</span>
              </div>
            </div>

            {/* Google Authentication button */}
            <button
              id="auth-btn-google"
              onClick={handleSimulatedGoogleLogin}
              className="w-full py-3 border border-slate-800 hover:bg-slate-900 rounded-xl text-xs font-medium text-slate-300 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                <g transform="matrix(1, 0, 0, 1, 0, 0)">
                  <path d="M21.35,11.1H12v2.7h5.38C16.88,15.75,14.63,17,12,17c-3.15,0-5.85-2.15-6.8-5.05C4.94,11.02,4.8,11.51,4.8,12s0.14,0.98,0.4,1.45 c0.95,2.9,3.65,5.05,6.8,5.05c1.87,0,3.58-0.63,4.95-1.78l3.9,3c-2.45,2.27-5.75,3.63-8.85,3.63C6.35,23.35,1.75,18.75,1.75,13 c0-5.75,4.6-10.35,10.25-10.35c3.23,0,6.13,1.35,8.23,3.55l-2.65,2.65C16.15,7.4,14.28,6.8,12,6.8c-3.15,0-5.85,2.15-6.8,5.05" fill="#4285F4" />
                </g>
              </svg>
              <span>Authenticate using Google</span>
            </button>
          </>
        )}

        {/* Footer Mode Toggles */}
        <div className="mt-6 flex justify-center text-xs text-slate-500 font-mono">
          {mode === 'login' && (
            <span>
              Don't have an account?{' '}
              <button
                id="auth-toggle-signup"
                onClick={() => handleModeSwitch('signup')}
                className="text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer underline"
              >
                Sign Up
              </button>
            </span>
          )}
          {mode === 'signup' && (
            <span>
              Already got an account?{' '}
              <button
                id="auth-toggle-login"
                onClick={() => handleModeSwitch('login')}
                className="text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer underline"
              >
                Login
              </button>
            </span>
          )}
          {mode === 'forgot' && (
            <button
              id="auth-toggle-back"
              onClick={() => handleModeSwitch('login')}
              className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
