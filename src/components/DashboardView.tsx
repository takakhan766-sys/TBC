/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  User, Mail, Shield, ShieldCheck, KeyRound, Clock, Activity, 
  Terminal, Globe, Cpu, RefreshCw, CheckCircle2, AlertTriangle, 
  Sparkles, Save, Download, Image as ImageIcon, Scissors, Type as TypeIcon,
  ArrowRight, Heart, Star, Flame, Gift
} from 'lucide-react';
import { UserProfile, SavedProject } from '../types';

interface DashboardViewProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
  onLogout: () => void;
  activeTab?: string;
  onNavigateTab?: (tab: string) => void;
  projects?: SavedProject[];
}

interface SecurityLog {
  id: string;
  userId: string;
  email: string;
  type: 'LOGIN' | 'REGISTER' | 'RESET_REQUEST' | 'RESET_SUCCESS' | 'PROFILE_UPDATE';
  timestamp: string;
  ip: string;
  userAgent: string;
  details: string;
}

export default function DashboardView({ 
  user, 
  onUpdateUser, 
  onLogout,
  activeTab = 'dashboard',
  onNavigateTab = () => {},
  projects = []
}: DashboardViewProps) {
  
  // Settings view state
  const [profileName, setProfileName] = useState(user.name);
  const [profileEmail, setProfileEmail] = useState(user.email);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatarSeed, setAvatarSeed] = useState(user.email.split('@')[0]);

  const [logs, setLogs] = useState<SecurityLog[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Fetch security logs from live API
  useEffect(() => {
    if (activeTab !== 'settings') return;
    
    let active = true;
    const fetchLogs = async () => {
      setLoadingLogs(true);
      try {
        const response = await fetch(`/api/auth/logs?email=${encodeURIComponent(user.email)}`);
        if (response.ok) {
          const resData = await response.json();
          if (active && resData.success) {
            setLogs(resData.logs || []);
          }
        }
      } catch (err) {
        console.error('Failed to retrieve core authentication logs from bank server', err);
      } finally {
        if (active) setLoadingLogs(false);
      }
    };

    fetchLogs();
    return () => {
      active = false;
    };
  }, [user.email, refreshTrigger, activeTab]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    setProfileSuccess('');

    if (!profileName.trim()) {
      setProfileError('Display Name cannot be empty.');
      return;
    }

    if (!profileEmail.trim() || !/\S+@\S+\.\S+/.test(profileEmail)) {
      setProfileError('Please specify a valid email address representation.');
      return;
    }

    if (newPassword && newPassword.length < 6) {
      setProfileError('New Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setProfileError('Confirm password does not match with the new password.');
      return;
    }

    setProfileLoading(true);

    try {
      // Dynamic Identicon seed generator
      const generatedAvatar = `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(avatarSeed)}`;

      const response = await fetch('/api/auth/update-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: user.id,
          name: profileName,
          email: profileEmail,
          password: newPassword || undefined,
          avatarUrl: avatarSeed !== user.email.split('@')[0] ? generatedAvatar : user.avatarUrl
        })
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        onUpdateUser(resData.user);
        setProfileSuccess('Your credentials & security configurations were successfully committed.');
        setNewPassword('');
        setConfirmPassword('');
        setRefreshTrigger(prev => prev + 1);
      } else {
        setProfileError(resData.error || 'Server rejected changes. Verify inputs.');
      }
    } catch (err) {
      setProfileError('Connection error occurred while updating profile settings.');
    } finally {
      setProfileLoading(false);
    }
  };

  const handleRandomizeAvatar = () => {
    const randomSeeds = ['spark', 'alpha', 'zephyr', 'delta', 'pixel', 'creator', 'brand', 'glow', 'tbc', 'expert', 'omega'];
    const selected = randomSeeds[Math.floor(Math.random() * randomSeeds.length)] + '-' + Math.floor(Math.random() * 100);
    setAvatarSeed(selected);
  };

  const handleExportBackup = () => {
    const dataToExport = {
      profile: {
        id: user.id,
        name: user.name,
        email: user.email,
        joinedAt: user.joinedAt,
        avatarUrl: user.avatarUrl
      },
      securityLogsCount: logs.length,
      historicalAuditTrails: logs,
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tbc_profile_vault_${user.id}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'REGISTER':
        return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'LOGIN':
        return 'bg-blue-105 text-blue-800 border border-blue-200';
      case 'RESET_REQUEST':
        return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'RESET_SUCCESS':
        return 'bg-teal-100 text-teal-800 border border-teal-200';
      case 'PROFILE_UPDATE':
        return 'bg-purple-100 text-purple-800 border border-purple-200';
      default:
        return 'bg-slate-100 text-slate-800 border border-slate-200';
    }
  };

  // State stats counters
  const totalCount = projects.length;
  const thumbnailCount = projects.filter(p => p.type === 'thumbnail').length;
  const backgroundCount = projects.filter(p => p.type === 'background').length;
  const captionCount = projects.filter(p => p.type === 'caption').length;

  // 1. RENDERING MAIN INTRODUCTORY TBC DASHBOARD
  if (activeTab === 'dashboard') {
    return (
      <div className="max-w-7xl mx-auto space-y-8">
        {/* WELCOME LARGE HERO BANNER */}
        <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 rounded-3xl p-6 md:p-10 text-white relative overflow-hidden shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Ambient graphics backgrounds */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-12 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Left information */}
          <div className="space-y-4 max-w-xl text-center md:text-left z-10 relative">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-bold font-mono text-blue-200 uppercase">
              <Sparkles className="w-4 h-4 animate-spin text-amber-300" /> 
              TBC BRAND ENGINE ACTIVE
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
              Create, Edit, and Grow with Powerful AI Tools
            </h1>
            <p className="text-sm text-blue-100/90 leading-relaxed max-w-md">
              TBC is the ultimate all-in-one platform to craft stunning YouTube thumbnails, isolate image cutouts, and generate energetic viral caption subtitles.
            </p>
            <div className="pt-2">
              <button 
                onClick={() => onNavigateTab('thumbnail-maker')}
                className="px-6 py-3 bg-white text-indigo-950 font-extrabold text-xs rounded-xl shadow-md cursor-pointer hover:bg-slate-100 transition-transform hover:scale-103 inline-flex items-center gap-2"
              >
                Create Your First Thumbnail <ArrowRight className="w-4 h-4 text-blue-600" />
              </button>
            </div>
          </div>

          {/* Right graphics dashboard cards */}
          <div className="relative w-full max-w-[320px] md:max-w-[360px] aspect-[4/3] flex items-center justify-center">
            {/* Base graphic preview card */}
            <div className="w-56 h-32 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl relative rotate-[-6deg] transition-all hover:rotate-0 duration-300">
              <div className="absolute top-2.5 left-2.5 w-6 h-6 rounded-lg bg-blue-505/30 border border-blue-400/20 flex items-center justify-center text-xs">🎨</div>
              <div className="h-2 w-24 bg-white/25 rounded-md absolute top-3.5 left-11" />
              <div className="h-5.5 w-44 bg-gradient-to-r from-amber-400 to-rose-450 rounded-lg absolute bottom-3 left-3 flex items-center justify-center text-[9px] font-black text-rose-950 px-2 tracking-wide">
                VIRAL CLICK BAIT CTR
              </div>
            </div>

            {/* Sparkle decorative items */}
            <div className="absolute top-[10%] right-[15%] p-2 rounded-xl bg-white/15 border border-white/10 backdrop-blur-md shadow-lg text-md rotate-[12deg] animate-pulse">
              🚀
            </div>
            <div className="absolute bottom-[10%] left-[10%] p-2 rounded-xl bg-white/15 border border-white/10 backdrop-blur-md shadow-lg text-md rotate-[-8deg]">
              🔥
            </div>
            <div className="absolute top-[45%] left-[-5%] p-2 rounded-xl bg-white/15 border border-white/15 backdrop-blur-md shadow-lg font-mono text-[9px] font-bold text-emerald-300 tracking-wider">
              ALWAYS FREE
            </div>
          </div>
        </section>

        {/* METRIC COUNTER CARDS ROW */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Projects', count: totalCount, desc: 'Accumulated creations', icon: Activity, color: 'text-blue-600 bg-blue-100/70 border-blue-105' },
            { label: 'Thumbnails Created', count: thumbnailCount, desc: 'High CTR layouts', icon: ImageIcon, color: 'text-violet-605 bg-violet-100/70 border-violet-105' },
            { label: 'Backgrounds Removed', count: backgroundCount, desc: 'Transparency isolated', icon: Scissors, color: 'text-emerald-600 bg-emerald-100/70 border-emerald-105' },
            { label: 'Captions Generated', count: captionCount, desc: 'Video sub clips', icon: TypeIcon, color: 'text-pink-600 bg-pink-100/70 border-pink-105' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex items-center gap-4 hover:border-blue-105 transition-colors"
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${item.color}`}>
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-slate-400 font-bold text-[10px] uppercase font-mono tracking-wider truncate">{item.label}</p>
                  <p className="text-2xl font-black text-slate-800 leading-none mt-1 font-mono">{item.count}</p>
                  <p className="text-[10px] text-slate-450 mt-1.5 truncate">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </section>

        {/* ALL AI TOOLS SHORTCUTS */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">All AI Tools</h2>
            <p className="text-xs md:text-sm text-slate-450 mt-0.5">Powerful AI core tools to boost and elevate your daily content creation workflow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-850 text-base">AI Thumbnail Maker</h3>
                  <p className="text-xs text-slate-450 leading-relaxed mt-2">
                    Generate jaw-dropping YouTube recommended thumbnail canvases (1280x720) automatically from text prompts in multiple styles.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onNavigateTab('thumbnail-maker')}
                className="mt-6 w-full py-2.5 bg-slate-50 border border-slate-200 hover:border-violet-300 text-slate-650 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Create Thumbnail <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Scissors className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-850 text-base">AI Background Remover</h3>
                  <p className="text-xs text-slate-450 leading-relaxed mt-2">
                    Strip background pixels from your subject files. Apply transparent cutouts instantly and combine them inside thumbnail layers.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onNavigateTab('background-remover')}
                className="mt-6 w-full py-2.5 bg-slate-50 border border-slate-200 hover:border-emerald-300 text-slate-650 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Remove Background <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-pink-100 text-pink-650 flex items-center justify-center">
                  <TypeIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-850 text-base">Auto Caption Generator</h3>
                  <p className="text-xs text-slate-450 leading-relaxed mt-2">
                    Import video segments and auto-generate transcribing kinetic subtitles. Customize layout styling presets to boost social click retention.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onNavigateTab('caption-generator')}
                className="mt-6 w-full py-2.5 bg-slate-50 border border-slate-200 hover:border-pink-300 text-slate-650 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Generate Captions <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* BOTTOM NOTICE FREE FOREVER CARDS */}
        <section className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
          <div className="flex gap-4 items-start md:items-center">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6 text-emerald-650" />
            </div>
            <div>
              <span className="inline-block bg-emerald-250/30 border border-emerald-200 text-[9px] text-emerald-700 font-extrabold px-2 py-0.5 rounded-md uppercase font-mono mb-1">Always Free</span>
              <h4 className="text-[13px] font-extrabold text-slate-805 leading-relaxed">
                TBC is a 100% free SaaS platform. No hidden charges. No subscriptions. No limits.
              </h4>
            </div>
          </div>
          <button 
            onClick={() => alert('Yep! Enjoy generating amazing graphics for free forever!')}
            className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl inline-block hover:bg-emerald-750 cursor-pointer shadow-sm shadow-emerald-600/10"
          >
            Always Free Plan
          </button>
        </section>
      </div>
    );
  }

  // 2. RENDERING INTEGRATED ACCOUNT SETTINGS & AUDIT TRAILS LOGS
  return (
    <div className="space-y-8">
      {/* Settings Welcome header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-2.5 py-1 rounded-md uppercase font-mono select-none">Vault Dashboard</span>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Set-up & Security Auditing</h1>
          </div>
          <p className="text-slate-450 text-xs md:text-sm mt-1">
            Configure profile credentials, alter avatar identifiers, backup local assets, and audit live cryptographic database access logs.
          </p>
        </div>

        <button
          onClick={handleExportBackup}
          className="px-4.5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer transition-all shadow-md"
        >
          <Download className="w-4 h-4 text-slate-300" />
          <span>Export Profile Backup JSON</span>
        </button>
      </div>

      {/* Stats indicators col widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Details overview card (Left Column) */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between shadow-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 bg-blue-100 px-2.5 py-1 rounded-md">
                ACTIVE USER SESSION
              </span>
              <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live Connection
              </span>
            </div>

            <div className="flex items-center gap-4 mt-6">
              <div className="w-14 h-14 rounded-2xl border border-slate-200 overflow-hidden shadow-inner shrink-0">
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden">
                <h3 className="font-extrabold text-slate-850 truncate">@{user.name}</h3>
                <p className="text-xs text-slate-450 font-mono truncate">{user.email}</p>
              </div>
            </div>

            <div className="space-y-3.5 mt-8 border-t border-slate-100 pt-6 font-mono text-[11px] text-slate-500">
              <div className="flex justify-between">
                <span>Unique Account ID</span>
                <span className="text-slate-800 font-bold select-all">{user.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Security State</span>
                <span className="text-emerald-500 font-bold">Authenticated</span>
              </div>
              <div className="flex justify-between">
                <span>Joined On</span>
                <span className="text-slate-800">{user.joinedAt}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center text-[10.5px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5 font-bold">
              <Globe className="w-3.5 h-3.5 text-blue-550" />
              NODE_JWT_SECURE
            </span>
            <span>IP: 127.0.0.1</span>
          </div>
        </div>

        {/* Telemetry metadata indicators (Mid Column) */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-600 bg-purple-100 px-2.5 py-1 rounded-md">
              CORE METRICS TELEMETRY
            </span>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-4 bg-slate-50 border border-slate-205 rounded-2xl">
                <p className="text-[9px] uppercase font-mono font-bold tracking-wider text-slate-400 leading-none">Security Audits</p>
                <p className="text-2xl font-black text-slate-800 font-mono mt-1.5">{logs.length}</p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-205 rounded-2xl">
                <p className="text-[9px] uppercase font-mono font-bold tracking-wider text-slate-400 leading-none">Database Nodes</p>
                <p className="text-xs font-bold text-emerald-600 font-mono mt-2.5 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  OPERATIONAL
                </p>
              </div>
            </div>

            <div className="space-y-3 mt-6 text-xs text-slate-500 font-mono">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-550 shrink-0" />
                <span>Simulated Ingress: <strong className="text-slate-800">0.0.0.0:3000</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-550 shrink-0" />
                <span>Backend State: <strong className="text-slate-800">users-db.json</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-550 shrink-0" />
                <span>History Retention: <strong className="text-slate-800">Unlimited</strong></span>
              </div>
            </div>
          </div>

          <div className="text-[10.5px] text-slate-400 font-mono flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Server session active and healthy</span>
          </div>
        </div>

        {/* Workspace checklist diagnostics (Right Column) */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between shadow-sm">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-600 bg-amber-100 px-2.5 py-1 rounded-md">
              WORKSPACE DIAGNOSTICS
            </span>

            <div className="space-y-3.5 mt-6 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-800">Pre-authenticated Enclave Active</h4>
                  <p className="text-[11px] text-slate-450 leading-relaxed">Credential storage validated against central registries.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-800">Static Storage Sync</h4>
                  <p className="text-[11px] text-slate-450 leading-relaxed">File listings verified matching localStorage buffers.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-800">Tamper-Proof Audit System</h4>
                  <p className="text-[11px] text-slate-450 leading-relaxed">All changes write immutable trace entries.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-[10.5px] leading-relaxed text-blue-600 font-mono mt-4 pt-4 border-t border-slate-100">
            ✓ Compliance metrics logged successfully
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column update forms */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
            <User className="text-blue-550 w-5 h-5" />
            <h3 className="font-bold text-slate-800 text-sm">Modify Profile Settings</h3>
          </div>

          {profileError && (
            <div className="flex gap-2 items-start p-3 bg-rose-50 border border-rose-100 text-rose-605 rounded-xl text-xs mb-4">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{profileError}</span>
            </div>
          )}

          {profileSuccess && (
            <div className="flex gap-2 items-start p-3 bg-emerald-50 border border-emerald-100 text-emerald-605 rounded-xl text-xs mb-4">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{profileSuccess}</span>
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Display Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="profile-input-name"
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Raw Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="profile-input-email"
                  type="email"
                  required
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  placeholder="email@example.com"
                />
              </div>
            </div>

            {/* Configurable Avatar Identicon Seed */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-slate-450 text-[10px] font-mono font-bold uppercase tracking-wider">Identicon Seed</label>
                <button
                  id="profile-btn-random-avatar"
                  type="button"
                  onClick={handleRandomizeAvatar}
                  className="text-[10px] text-blue-600 hover:text-blue-500 font-mono font-bold"
                >
                  🎲 Randomize Seed
                </button>
              </div>
              <input
                id="profile-input-avatar-seed"
                type="text"
                value={avatarSeed}
                onChange={(e) => setAvatarSeed(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-202 rounded-xl text-slate-700 text-xs font-mono outline-none"
                placeholder="avatar-seed-key"
              />
              <p className="text-[10px] text-slate-400 font-mono mt-1">Updates your Identicon display instantly.</p>
            </div>

            <div className="border-t border-slate-100 my-5 pt-4 space-y-4">
              <div className="flex items-center gap-1.5 text-[11px] text-blue-600 font-bold font-mono uppercase tracking-wider">
                <KeyRound className="w-4 h-4" />
                <span>Security Password Modify</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 text-xs font-semibold">New Password</label>
                <input
                  id="profile-input-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 focus:bg-white outline-none"
                  placeholder="Leave empty or unchanged"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 text-xs font-semibold">Confirm New Password</label>
                <input
                  id="profile-input-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs focus:ring-1 focus:ring-blue-500 focus:bg-white outline-none"
                  placeholder="Leave empty or unchanged"
                />
              </div>
            </div>

            <button
              id="profile-btn-submit"
              type="submit"
              disabled={profileLoading}
              className="w-full mt-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{profileLoading ? 'Syncing...' : 'Save credentials Settings'}</span>
            </button>
          </form>
        </div>

        {/* Real Live Security Database Auditing table */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm lg:col-span-2 relative">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Activity className="text-blue-550 w-5 h-5 shrink-0" />
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Security Audit Logs Trails</h3>
                <p className="text-[11px] text-slate-450 mt-0.5">Live database triggers generated on credentials synchronization and API profiles.</p>
              </div>
            </div>
            
            <button
              id="btn-refresh-logs"
              onClick={() => setRefreshTrigger(prev => prev + 1)}
              className="p-2 hover:bg-slate-50 border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 transition-all cursor-pointer flex items-center gap-1 text-[11px] font-mono"
              title="Refresh security feed"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingLogs ? 'animate-spin' : ''}`} />
              RELOAD
            </button>
          </div>

          <div className="overflow-x-auto min-h-[350px]">
            {loadingLogs ? (
              <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex flex-col items-center justify-center">
                <RefreshCw className="w-8 h-8 text-blue-555 animate-spin" />
                <span className="text-xs text-slate-450 mt-2 font-mono">Fetching logs...</span>
              </div>
            ) : null}

            {logs.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-12 text-center h-[350px]">
                <Shield className="w-12 h-12 text-slate-350 mb-3 stroke-[1.5]" />
                <h4 className="font-bold text-slate-700">No security logs audited yet</h4>
                <p className="text-slate-450 text-xs max-w-sm mt-1 leading-relaxed font-mono">
                  Incoming session events and registry updates will populate logs in real-time.
                </p>
              </div>
            ) : (
              <table className="w-full text-left font-mono text-xs text-slate-650 border-collapse">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-100 pb-2 bg-slate-50 text-[10px] uppercase font-bold tracking-wider">
                    <th className="py-3 px-3">TIMESTAMP</th>
                    <th className="py-3 px-3">ACTION EVENT</th>
                    <th className="py-3 px-3 text-left">DETAILS / STATUS</th>
                    <th className="py-3 px-3">IP ADDRESS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-2.5 text-slate-450 whitespace-nowrap text-[11px]">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </td>
                      <td className="py-3 px-2.5">
                        <span className={`px-2 py-0.5 text-[9px] font-extrabold rounded-md tracking-wider ${getBadgeStyle(log.type)}`}>
                          {log.type}
                        </span>
                      </td>
                      <td className="py-3 px-2.5 text-slate-850">
                        <span className="line-clamp-2 md:line-clamp-1 break-all" title={log.details}>
                          {log.details}
                        </span>
                      </td>
                      <td className="py-3 px-2.5 text-slate-550 font-semibold">{log.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
