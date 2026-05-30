/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, KeyRound, AlertCircle, ArrowLeft, CheckCircle2, ShieldCheck, Undo2, Lock } from 'lucide-react';

interface ForgotPasswordViewProps {
  onNavigate: (page: string) => void;
}

export default function ForgotPasswordView({ onNavigate }: ForgotPasswordViewProps) {
  // Navigation states
  const [step, setStep] = useState<1 | 2>(1); // 1: Send Request, 2: Reset Password
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Diagnostic states
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [simulationCode, setSimulationCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSimulationCode('');

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a valid email identifier.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setSuccess('A recovery security sequence has been initiated safely.');
        if (resData.code) {
          setSimulationCode(resData.code); // Safe-eye simulated token output
        }
        setStep(2); // Jump to enter code
      } else {
        setError(resData.error || 'Recovery rejected: Verify your account exists.');
      }
    } catch (err) {
      setError('Network connection failed. Verify the backend process is active.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!code.trim()) {
      setError('6-Digit Verification code parameter is required.');
      return;
    }

    if (newPassword.length < 6) {
      setError('New password must contain at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Confirm password field does not match.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          code,
          newPassword
        })
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setSuccess('Security credentials altered. Retrying navigation to Sign In...');
        setTimeout(() => {
          onNavigate('login');
        }, 2200);
      } else {
        setError(resData.error || 'Verification values mismatch. Verify code and try again.');
      }
    } catch (err) {
      setError('Express server network route unreachable.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-24 relative overflow-hidden bg-slate-50 font-sans">
      {/* Background gradients */}
      <div className="absolute top-[10%] left-[-15%] w-[40%] h-[40%] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-15%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      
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
        {/* Portal Headers */}
        <div className="flex flex-col items-center text-center justify-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-550 from-amber-500 to-indigo-600 flex items-center justify-center shadow-md mb-3">
            <ShieldCheck className="w-5 h-5 text-white animate-pulse" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">
            Security Recovery
          </h2>
          <p className="text-xs text-slate-450 mt-1.5 max-w-xs font-semibold leading-relaxed">
            {step === 1 ? 'Dispatch a simulated recovery verification access token.' : 'Enter verify code parameters to alter account password.'}
          </p>
        </div>

        {/* Diagnostics warnings feedback banners */}
        {error && (
          <div className="flex gap-2 items-start p-3 bg-rose-50 border border-rose-100 text-rose-605 rounded-xl text-xs mb-4 font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex gap-2 items-start p-3 bg-emerald-50 border border-emerald-100 text-emerald-605 rounded-xl text-xs mb-4 font-semibold animate-pulse">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {/* Interactive Simulated code display */}
        {simulationCode && (
          <div className="p-4 bg-blue-50 border border-blue-200 text-blue-800 rounded-2xl text-xs mb-5 font-mono space-y-1.5 select-all">
            <p className="font-extrabold text-[9px] uppercase tracking-wider text-blue-700 flex items-center gap-1.5 leading-none">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
              Developer Simulation Gateway
            </p>
            <p className="text-blue-650 leading-relaxed text-[11px]">
              The local Express database bypassed an SMTP daemon and returned this mock token instantly:
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-blue-200/50 mt-2">
              <span className="font-sans font-semibold">Code:</span>
              <strong className="text-blue-900 text-base font-extrabold tracking-wider">{simulationCode}</strong>
            </div>
          </div>
        )}

        {/* Form elements switch block */}
        {step === 1 ? (
          <form onSubmit={handleSendCode} className="space-y-4 font-sans">
            <div className="space-y-1.5">
              <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Registered Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  id="forgot-input-email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            <button
              id="forgot-btn-send"
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-650 hover:opacity-95 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Dispatch Recovery Verification'
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4 font-sans">
            <div className="space-y-1.5">
              <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Verification Code Token</label>
              <input
                id="forgot-input-code"
                type="text"
                required
                maxLength={6}
                placeholder="6-Digit security token"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-center tracking-widest text-sm font-extrabold font-mono focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">New Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  id="forgot-input-password"
                  type="password"
                  required
                  placeholder="At least 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Confirm New Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  id="forgot-input-confirm"
                  type="password"
                  required
                  placeholder="At least 6 characters"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                id="forgot-btn-back-step"
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer"
              >
                Back
              </button>
              <button
                id="forgot-btn-submit-reset"
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-650 hover:opacity-95 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  'Overwrite Password'
                )}
              </button>
            </div>
          </form>
        )}

        {/* Back navigation */}
        <div className="mt-8 flex justify-center text-xs text-slate-400 font-bold font-sans">
          <button
            id="forgot-toggle-back-login"
            onClick={() => onNavigate('login')}
            className="flex items-center gap-1.5 text-blue-600 hover:text-blue-500 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5 text-blue-500" />
            <span>Abandon & Return to Sign In</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
