/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ShieldCheck, KeyRound, Activity, ArrowRight, UserCheck, Scissors, Type as TypeIcon, Image as ImageIcon, Gift } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  onOpenAuth: (mode?: 'login' | 'signup') => void;
}

export default function LandingPage({ onNavigate, onOpenAuth }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 overflow-x-hidden selection:bg-blue-600 selection:text-white relative z-10 pt-16">
      {/* Soft Ambient blue-purple background glows */}
      <div className="absolute top-[10%] left-[-10%] w-[45%] h-[45%] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[45%] h-[45%] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero portion */}
      <section className="relative pt-20 pb-16 px-6 max-w-7xl mx-auto text-center space-y-8">
        
        {/* Glow Pill Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-blue-500 animate-spin" />
          <span>The All-In-One AI Content Platform</span>
        </motion.div>

        {/* Dynamic Header Display Typography */}
        <div className="space-y-4">
          <motion.h1 
            className="text-4xl sm:text-6xl md:text-7xl font-sans font-black tracking-tight text-slate-900 leading-tight max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            Empower Your Brand with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700">
              AI-Powered Creator Tools
            </span>
          </motion.h1>

          <motion.p 
            className="mt-6 text-sm sm:text-base md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-semibold"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            TBC (The Branding Creator) gives you instant access to advanced AI Thumbnail Makers, high-fidelity Background Removers, and Auto Subtitle Aligners. All 100% Free Forever.
          </motion.p>
        </div>

        {/* Action button portals */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 pt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <button 
            id="hero-btn-login"
            onClick={() => onNavigate('login')}
            className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-extrabold text-xs tracking-wide rounded-xl shadow-lg shadow-blue-500/10 transition-all flex items-center gap-2 cursor-pointer group"
          >
            <span>Enter Creator Dashboard</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            id="hero-btn-signup"
            onClick={() => onNavigate('signup')}
            className="px-8 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-extrabold text-xs tracking-wide rounded-xl transition-all cursor-pointer shadow-sm"
          >
            Create Your Free Account
          </button>
        </motion.div>

        {/* Bento Grid AI Tools Teaser */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 text-left max-w-6xl mx-auto border border-slate-100 rounded-3xl p-6 bg-white shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Card 1: Thumbnail */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 flex flex-col justify-between h-48 hover:border-blue-300 transition-all cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest font-extrabold">01 // VISUAL LAYOUT</span>
              <ImageIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-850 text-sm">AI Thumbnail Maker</h3>
              <p className="text-[11px] text-slate-450 mt-1.5 leading-relaxed">
                Generate high CTR YouTube recommended canvases automatically based on styles like Viral, Gaming, and Documentary.
              </p>
            </div>
          </div>

          {/* Card 2: Background Remover */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 flex flex-col justify-between h-48 hover:border-indigo-300 transition-all cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-indigo-650 uppercase tracking-widest font-extrabold">02 // TRANSPARENCY</span>
              <Scissors className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-850 text-sm">AI Background Remover</h3>
              <p className="text-[11px] text-slate-450 mt-1.5 leading-relaxed">
                Isolate foreground personas or objects into clean PNG files automatically using intelligent client-side canvas matrices.
              </p>
            </div>
          </div>

          {/* Card 3: Captions Aligner */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 flex flex-col justify-between h-48 hover:border-pink-300 transition-all cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-pink-650 uppercase tracking-widest font-extrabold">03 // SUBTITLES</span>
              <TypeIcon className="w-5 h-5 text-pink-600" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-850 text-sm">Auto Caption Generator</h3>
              <p className="text-[11px] text-slate-450 mt-1.5 leading-relaxed">
                Apply viral kinetic subtitles mimicking MrBeast, Hormozi, or TikTok loops, aligning exact audio waveforms beautifully.
              </p>
            </div>
          </div>

          {/* Card 4: Audit Vault */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 flex flex-col justify-between h-48 hover:border-slate-400 transition-all cursor-pointer">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-extrabold">04 // VAULT SECURITY</span>
              <ShieldCheck className="w-5 h-5 text-emerald-505 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-850 text-sm">Cryptographic Audits</h3>
              <p className="text-[11px] text-slate-450 mt-1.5 leading-relaxed">
                Audit live authentication API registries, change profile credentials, and backup data structures via localized enclaves.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Free Forever Banner info details */}
      <section className="bg-emerald-55 bg-white border-y border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 border border-emerald-100 px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase">
            <Gift className="w-4 h-4 text-emerald-600 animate-bounce" /> Always Free
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">100% Free Forever Creator Software Layout</h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            No limits, no subscriptions, and no trial walls. TBC is built to sustain all visual creator outputs freely, supported by a localized sandbox user JSON memory stack.
          </p>
        </div>
      </section>

      {/* Footer block */}
      <footer className="border-t border-slate-100 bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-xs font-mono">
          <div className="flex items-center gap-1">
            <span className="text-blue-600 font-bold tracking-wider mr-2">TBC BRAND CREATOR</span>
            <span>© 2026 TBC Solutions Inc. All Rights Reserved.</span>
          </div>
          <div className="flex gap-6 font-semibold">
            <a href="#" onClick={(e) => { e.preventDefault(); alert('100% free open-source terms!'); }} className="hover:text-slate-800 transition-colors">Privacy policy</a>
            <a href="#" onClick={(e) => { e.preventDefault(); alert('100% cloud secure sandbox compliance.'); }} className="hover:text-slate-800 transition-colors">Workspace Compliance</a>
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Client-side sandbox API active.'); }} className="hover:text-slate-800 transition-colors">API References</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
