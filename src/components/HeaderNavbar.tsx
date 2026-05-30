/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LayoutDashboard, LogOut, ShieldCheck, HelpCircle, Activity, KeyRound, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderNavbarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  user: UserProfile | null;
  onLogout: () => void;
  onOpenAuth: (mode?: 'login' | 'signup') => void;
}

export default function HeaderNavbar({ activePage, onNavigate, user, onLogout, onOpenAuth }: HeaderNavbarProps) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Nav configuration - Stripped down to requested Auth & Dashboard module
  const navigationItems = [
    { id: 'dashboard', label: 'My Dashboard', icon: LayoutDashboard },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 border-b border-slate-100 backdrop-blur-xl px-6 py-3.5 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between font-sans">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('/')} 
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/10 group-hover:scale-105 transition-all">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-black text-slate-800 text-sm tracking-wider leading-none">TBC</span>
            <span className="text-[9px] text-blue-600 font-extrabold leading-none mt-1 uppercase tracking-widest">The Branding Creator</span>
          </div>
        </div>

        {/* Right side operations */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* Unlimited Free Badge */}
              <div 
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-105 select-none cursor-default"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-blue-700 font-mono font-bold tracking-wider uppercase">SECURE SESSION</span>
              </div>

              {/* Account Dropdown Control */}
              <div className="relative">
                <button
                  id="header-user-avatar"
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="w-9 h-9 rounded-xl border border-slate-220 overflow-hidden shadow-sm cursor-pointer transition-transform duration-200 hover:scale-105"
                >
                  <img referrerPolicy="no-referrer" src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                </button>

                {showProfileDropdown && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowProfileDropdown(false)} 
                    />
                    <div className="absolute right-0 mt-2.5 w-60 rounded-2xl bg-white border border-slate-100 shadow-2xl py-3.5 px-4 z-20 layout-anim">
                      <div className="pb-3 border-b border-slate-100 mb-2">
                        <p className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">ACCOUNT DESIGNATION</p>
                        <p className="font-extrabold text-slate-800 text-sm whitespace-nowrap overflow-hidden text-ellipsis mt-1">@{user.name}</p>
                        <p className="text-xs text-slate-450 truncate">{user.email}</p>
                      </div>

                      <div className="py-1">
                        <div className="flex justify-between items-center px-2.5 py-1 bg-blue-50 rounded-lg border border-blue-100 mb-3 text-[10px] font-mono">
                          <span className="text-blue-700 font-bold uppercase">ROLE</span>
                          <span className="text-blue-600 font-bold">Creator Sandbox</span>
                        </div>

                        <button
                          id="btn-header-logout"
                          onClick={() => {
                            onLogout();
                            setShowProfileDropdown(false);
                          }}
                          className="flex items-center gap-2.5 w-full text-left px-2 py-2 text-xs text-rose-600 hover:text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer transition-all font-bold"
                        >
                          <LogOut className="w-4 h-4 text-rose-500" />
                          <span>Terminate Session</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <div className="flex gap-2 font-mono text-[11px]">
              <button
                id="btn-nav-login"
                onClick={() => onOpenAuth('login')}
                className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl font-bold text-slate-700 transition-all cursor-pointer"
              >
                Sign In
              </button>
              <button
                id="btn-nav-signup"
                onClick={() => onOpenAuth('signup')}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 rounded-xl font-bold text-white shadow-sm shadow-blue-500/10 transition-all cursor-pointer"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
