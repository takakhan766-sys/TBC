/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Scissors, 
  Type as TypeIcon, 
  FolderClosed, 
  Volume2, 
  Palette, 
  Download, 
  HelpCircle, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Sparkles,
  Menu,
  X,
  Plus,
  Trash2,
  ChevronRight,
  Sun,
  Moon,
  Search,
  Bell,
  Check,
  Play,
  Pause,
  AlertCircle,
  Send,
  Sliders,
  Globe,
  CheckCircle2,
  Lock,
  Gift,
  ExternalLink,
  Laptop
} from 'lucide-react';

// Subcomponents
import HeaderNavbar from './components/HeaderNavbar';
import LandingPage from './components/LandingPage';
import LoginPageView from './components/LoginPageView';
import SignupPageView from './components/SignupPageView';
import ForgotPasswordView from './components/ForgotPasswordView';
import DashboardView from './components/DashboardView';
import ThumbnailMakerView from './components/ThumbnailMakerView';
import BackgroundRemoverView from './components/BackgroundRemoverView';
import CaptionGeneratorView from './components/CaptionGeneratorView';

// Shared types
import { UserProfile, SavedProject } from './types';

export default function App() {
  // User Profile state (persisted on client-side localStorage for frictionless developer testing)
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('tbc_authed_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Navigation State for guests / outside layout
  const [activePage, setActivePage] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('tbc_authed_user');
      return saved ? 'dashboard' : 'home';
    } catch (e) {
      return 'home';
    }
  });

  // Active workspace tab for logged in users
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Sidebar toggle state for mobile
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Back Dashboard callback handler supporting custom triggers
  const goBackDashboard = useCallback(() => {
    setActiveTab('dashboard');
    setActivePage('dashboard');
  }, []);

  useEffect(() => {
    (window as any).goBackDashboard = () => {
      if (window.history.length > 1) {
        window.history.back();
      }
      goBackDashboard();
    };
    return () => {
      delete (window as any).goBackDashboard;
    };
  }, [goBackDashboard]);

  // Projects state
  const [projects, setProjects] = useState<SavedProject[]>(() => {
    try {
      const saved = localStorage.getItem('tbc_user_projects');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: 'proj-1',
        name: 'Ultimate Minecraft Viral Thumbnail',
        type: 'thumbnail',
        createdAt: '2026-05-29',
        previewUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80',
        assetDetails: 'Saturated neon gaming layout'
      },
      {
        id: 'proj-2',
        name: 'Camera Studio Background Remove',
        type: 'background',
        createdAt: '2026-05-30',
        previewUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80',
        assetDetails: 'Clean transparent backdrop'
      },
      {
        id: 'proj-3',
        name: 'SaaS Walkthrough Reel Captions',
        type: 'caption',
        createdAt: '2026-05-30',
        previewUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80',
        assetDetails: 'Viral energetic kinetic captions'
      }
    ];
  });

  // Simulated AI Voiceover lists
  const [voiceovers, setVoiceovers] = useState<any[]>([
    { id: 'v-1', text: 'Hey guys! Spot the difference with this amazing new thumbnail maker!', voice: 'Bella', date: '2026-05-30', length: '5.2s' },
  ]);

  // Brand kit state
  const [brandColors, setBrandColors] = useState<string[]>(['#3b82f6', '#8b5cf6', '#ec4899']);
  const [brandFonts, setBrandFonts] = useState({ display: 'Outfit', body: 'Inter' });
  const [brandLogo, setBrandLogo] = useState<string | null>('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=80&q=80');

  // Support tickets
  const [tickets, setTickets] = useState<any[]>([
    { id: 't-1', subject: 'Enhance thumbnail template category options', category: 'Feature', status: 'Replied', date: '2026-05-29' }
  ]);

  // Global search keywords in top bar
  const [topSearch, setTopSearch] = useState('');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Trigger quick informational toast signals
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Safe navigation control
  const handleNavigate = (page: string) => {
    if (page === '/') {
      setActivePage(user ? 'dashboard' : 'home');
      return;
    }

    if (page === 'dashboard' && !user) {
      setActivePage('login');
      showToast('⚠️ Session token missing! Please Sign In first.');
      return;
    }

    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenAuth = (mode?: 'login' | 'signup') => {
    if (mode === 'signup') {
      setActivePage('signup');
    } else {
      setActivePage('login');
    }
  };

  const handleAuthSuccess = (registeredUser: UserProfile) => {
    setUser(registeredUser);
    try {
      localStorage.setItem('tbc_authed_user', JSON.stringify(registeredUser));
    } catch (e) {
      console.error('Failed to log session in storage', e);
    }
    setActivePage('dashboard');
    setActiveTab('dashboard');
    showToast(`🚀 Welcome back, @${registeredUser.name}! Session established.`);
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem('tbc_authed_user');
    } catch (e) {
      console.error('Failed to remove session token', e);
    }
    setActivePage('home');
    showToast('🔒 Session terminated. Profile vault locked.');
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    try {
      localStorage.setItem('tbc_authed_user', JSON.stringify(updatedUser));
    } catch (e) {
      console.error('Failed to record settings updates', e);
    }
    showToast('🔑 Custom credentials & profile parameters updated.');
  };

  // Add Project
  const handleAddProject = (newProj: SavedProject) => {
    setProjects(prev => {
      const updated = [newProj, ...prev];
      try {
        localStorage.setItem('tbc_user_projects', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
    showToast(`🎨 Project "${newProj.name}" compiled and saved!`);
  };

  // Delete project
  const handleDeleteProject = (id: string) => {
    setProjects(prev => {
      const filtered = prev.filter(p => p.id !== id);
      try {
        localStorage.setItem('tbc_user_projects', JSON.stringify(filtered));
      } catch (e) {}
      return filtered;
    });
    showToast('🗑️ Project removed.');
  };

  const handleCreateVoiceover = (text: string, voiceName: string) => {
    if (!text.trim()) {
      showToast('⚠️ Please enter voiceover text.');
      return;
    }
    const newVo = {
      id: `v-${Date.now()}`,
      text,
      voice: voiceName,
      date: new Date().toISOString().split('T')[0],
      length: `${Math.floor(Math.random() * 5) + 3}.${Math.floor(Math.random() * 9)}s`
    };
    setVoiceovers(prev => [newVo, ...prev]);
    showToast(`🎤 Simulated AI voice created under: "${voiceName}"!`);
  };

  const handleCreateTicket = (subject: string, category: string, msg: string) => {
    if (!subject.trim() || !msg.trim()) {
      showToast('⚠️ Please fill in all fields.');
      return;
    }
    const newTicket = {
      id: `t-${Date.now()}`,
      subject,
      category,
      status: 'Open',
      date: new Date().toISOString().split('T')[0]
    };
    setTickets(prev => [newTicket, ...prev]);
    showToast('🎟️ Support ticket created! Our team will respond shortly.');
  };

  // Tab configurations matching requested "TBC" menu screenshot
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'thumbnail-maker', label: 'AI Thumbnail Maker', icon: ImageIcon },
    { id: 'background-remover', label: 'AI Background Remover', icon: Scissors },
    { id: 'caption-generator', label: 'Auto Caption Generator', icon: TypeIcon },
    { id: 'projects', label: 'My Projects', icon: FolderClosed },
    { id: 'voiceover', label: 'AI Voiceover', icon: Volume2, tag: 'New', tagColor: 'bg-blue-100 text-blue-600' },
    { id: 'brand-kit', label: 'Brand Kit', icon: Palette },
    { id: 'exports', label: 'My Exports', icon: Download },
    { id: 'support', label: 'Support', icon: HelpCircle },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden transition-all text-slate-800">
      {/* Toast notifications */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl flex items-center gap-2 text-xs font-mono font-bold text-white"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Guest Layout vs Authenticated App Workspace Layout */}
      {!user ? (
        // GUEST VIEW (Landing page, login, signup, forgot password)
        <div className="min-h-screen bg-slate-50 relative selection:bg-indigo-600 selection:text-white">
          <HeaderNavbar 
            activePage={activePage} 
            onNavigate={handleNavigate} 
            user={user} 
            onLogout={handleLogout} 
            onOpenAuth={handleOpenAuth}
          />
          <main className="relative pt-4 min-h-screen">
            <AnimatePresence mode="wait">
              {activePage === 'home' && (
                <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                  <LandingPage 
                    onNavigate={handleNavigate} 
                    onOpenAuth={handleOpenAuth} 
                  />
                </motion.div>
              )}

              {activePage === 'login' && (
                <motion.div key="login" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }}>
                  <LoginPageView 
                    onNavigate={handleNavigate} 
                    onAuthSuccess={handleAuthSuccess}
                  />
                </motion.div>
              )}

              {activePage === 'signup' && (
                <motion.div key="signup" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }}>
                  <SignupPageView 
                    onNavigate={handleNavigate} 
                    onAuthSuccess={handleAuthSuccess}
                  />
                </motion.div>
              )}

              {activePage === 'forgot-password' && (
                <motion.div key="forgot-password" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }}>
                  <ForgotPasswordView 
                    onNavigate={handleNavigate} 
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      ) : (
        // AUTHENTICATED TBC SAAS WORKSPACE
        <div className="min-h-screen bg-slate-50 flex font-sans select-none">
          {/* LEFT SIDEBAR (Desktop) */}
          <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-100 shrink-0">
            {/* Sidebar Logo Header */}
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                <Sparkles className="w-5.5 h-5.5 text-blue-600 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-blue-600 text-lg leading-none tracking-tight">TBC</span>
                <span className="text-[10px] text-slate-400 font-bold tracking-widest mt-0.5 uppercase">The Branding Creator</span>
              </div>
            </div>

            {/* Sidebar Menu Items */}
            <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`sidebar-item-${item.id}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer ${
                      isActive 
                        ? 'bg-blue-50 text-blue-700' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.tag && (
                      <span className={`text-[10px] uppercase px-1.5 py-0.5 font-bold rounded-md ${item.tagColor}`}>
                        {item.tag}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Free Forever Sidebar Badge Card */}
            <div className="p-5 border-t border-slate-100">
              <div className="p-4 rounded-2xl bg-gradient-to-tr from-slate-900 to-indigo-950 text-white relative overflow-hidden shadow-md">
                <div className="absolute top-[-10px] right-[-10px] w-12 h-12 bg-white/5 rounded-full blur-xl" />
                <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase bg-indigo-500 rounded-md tracking-wider mb-2">
                  100% Free Forever
                </span>
                <h4 className="text-xs font-bold leading-relaxed">
                  TBC is and will always be 100% free for everyone.
                </h4>
                <button 
                  onClick={() => showToast('❤️ Thank you! Yes, everything is and will remain free.')}
                  className="mt-3.5 w-full py-1.5 bg-white text-indigo-950 hover:bg-blue-550 hover:text-slate-900 font-bold text-[10px] rounded-lg transition-transform hover:scale-102 flex items-center justify-center gap-1 cursor-pointer"
                >
                  Learn More <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </aside>

          {/* MOBILE SIDEBAR DRAWERS */}
          <AnimatePresence>
            {mobileSidebarOpen && (
              <>
                {/* Backdrop veil */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMobileSidebarOpen(false)}
                  className="fixed inset-0 bg-black/60 z-50 lg:hidden"
                />
                <motion.aside 
                  initial={{ x: -280 }}
                  animate={{ x: 0 }}
                  exit={{ x: -280 }}
                  transition={{ type: 'spring', damping: 25 }}
                  className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 flex flex-col lg:hidden shadow-2xl"
                >
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-600/10 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-extrabold text-blue-600 text-base leading-none">TBC</span>
                        <span className="text-[9px] text-slate-450 font-bold uppercase tracking-wider mt-0.5">The Branding Creator</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setMobileSidebarOpen(false)}
                      className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Nav scrolling list */}
                  <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
                    {sidebarItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          id={`mob-sidebar-item-${item.id}`}
                          onClick={() => {
                            setActiveTab(item.id);
                            setMobileSidebarOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer ${
                            isActive 
                              ? 'bg-blue-50 text-blue-700' 
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                            <span>{item.label}</span>
                          </div>
                          {item.tag && (
                            <span className={`text-[10px] uppercase px-1.5 py-0.5 font-bold rounded-md ${item.tagColor}`}>
                              {item.tag}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </nav>

                  <div className="p-4 border-t border-slate-100">
                    <p className="text-[10px] text-center text-slate-400 font-bold tracking-widest uppercase">100% Free Creator Tool</p>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* MAIN CONTAINER WORKSPACE */}
          <div className="flex-1 flex flex-col min-w-0 min-h-screen">
            {/* BLUE-PURPLE GRADIENT HEADER TOP BAR */}
            <header className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white px-6 py-4 shadow-md sticky top-0 z-30 flex items-center justify-between">
              {/* Left Side elements */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setMobileSidebarOpen(true)}
                  className="p-1.5 hover:bg-white/10 rounded-lg lg:hidden"
                >
                  <Menu className="w-5.5 h-5.5 text-white" />
                </button>
                <div className="hidden sm:block">
                  <h2 className="text-sm font-semibold text-blue-100 tracking-wider font-mono">THE ALL-IN-ONE PLATFORM</h2>
                  <h1 className="text-xl font-black tracking-tight leading-none mt-0.5">TBC Workspace</h1>
                </div>
              </div>

              {/* Right Side actions list */}
              <div className="flex items-center gap-3">
                {/* 100% Free Forever Gift Pill */}
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/15 border border-emerald-400/25 rounded-full select-none cursor-default">
                  <Gift className="w-4 h-4 text-emerald-300 animate-bounce" />
                  <span className="text-[10.5px] text-emerald-200 font-bold tracking-wide uppercase">100% Free Forever</span>
                </div>

                {/* Simulated notifications */}
                <button 
                  onClick={() => showToast('🔔 Notification feed loaded: all background engines functioning optimally.')}
                  className="p-2 hover:bg-white/10 rounded-xl relative transition-transform hover:scale-105 cursor-pointer"
                >
                  <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
                  <Bell className="w-5 h-5 text-slate-100" />
                </button>

                {/* Live Status indicator */}
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-white/10 border border-white/5 rounded-xl font-mono text-[11px] text-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>LIVE ACTIVE</span>
                </div>

                {/* Profile menu dropdown widget */}
                <div className="h-8 w-[1px] bg-white/20 mx-1 hidden xs:block" />

                <div className="flex items-center gap-3 bg-white/10 p-1.5 rounded-2xl border border-white/5 shadow-inner">
                  <div className="w-8 h-8 rounded-xl bg-white/15 border border-white/10 overflow-hidden shrink-0">
                    <img referrerPolicy="no-referrer" src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="hidden pr-2 md:flex flex-col text-left">
                    <span className="text-xs font-black truncate max-w-[100px]">@{user.name}</span>
                    <span className="text-[9px] text-blue-200 leading-none">Free Unlimited Plan</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    title="Sign Out"
                    className="p-1.5 hover:bg-rose-500/20 text-rose-200 hover:text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </header>

            {/* TAB OUTLET CONTENT WRAPPER */}
            <main className="flex-1 p-6 overflow-y-auto">
              {activeTab !== 'dashboard' && (
                <div className="mb-6 flex items-center justify-between bg-white border border-slate-100/90 rounded-2xl px-5 py-3.5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <button
                      id="go-back-dashboard-btn"
                      onClick={goBackDashboard}
                      className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-black text-slate-800 transition-all focus:outline-none cursor-pointer group"
                    >
                      <span className="group-hover:-translate-x-0.5 transition-transform inline-block text-blue-650 font-extrabold text-[13px]">⬅</span>
                      Back Dashboard
                    </button>
                    <div className="h-4 w-[1px] bg-slate-200" />
                    <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase font-mono">
                      Workspace Hub / {activeTab.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              )}

              <AnimatePresence mode="wait">
                {/* 1. CORE DASHBOARD HUB */}
                {activeTab === 'dashboard' && (
                  <motion.div 
                    key="tab-dashboard" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                  >
                    <DashboardView 
                      user={user} 
                      onUpdateUser={handleUpdateUser} 
                      onLogout={handleLogout}
                      activeTab="dashboard"
                      onNavigateTab={(tab) => setActiveTab(tab)}
                      projects={projects}
                    />
                  </motion.div>
                )}

                {/* 2. REAL AI THUMBNAIL MAKER FUNCTIONAL ENGINE */}
                {activeTab === 'thumbnail-maker' && (
                  <motion.div 
                    key="tab-thumbnail" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-white border border-slate-100 rounded-3xl p-4 md:p-6 shadow-sm"
                  >
                    <div className="mb-4">
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-2.5 py-1 rounded-md">Creative Design Sandbox</span>
                      <h1 className="text-xl md:text-2xl font-black mt-2 text-slate-900 tracking-tight">AI Thumbnail Maker</h1>
                      <p className="text-xs md:text-sm text-slate-550">Input a text prompt, select viral styling presets, and render a YouTube recommended 1280x720 graphic instantly.</p>
                    </div>
                    <ThumbnailMakerView onAddProject={handleAddProject} />
                  </motion.div>
                )}

                {/* 3. REAL AI BACKGROUND REMOVER FUNCTIONAL ENGINE */}
                {activeTab === 'background-remover' && (
                  <motion.div 
                    key="tab-background" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-white border border-slate-100 rounded-3xl p-4 md:p-6 shadow-sm"
                  >
                    <div className="mb-4">
                      <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-100 px-2.5 py-1 rounded-md">Smart Transparency Portals</span>
                      <h1 className="text-xl md:text-2xl font-black mt-2 text-slate-900 tracking-tight">AI Background Remover</h1>
                      <p className="text-xs md:text-sm text-slate-550">Isolate faces, objects, or items from raw photos beautifully utilizing advanced client-side canvas masks.</p>
                    </div>
                    <BackgroundRemoverView onAddProject={handleAddProject} />
                  </motion.div>
                )}

                {/* 4. REAL AUTO CAPTION GENERATOR FUNCTIONAL ENGINE */}
                {activeTab === 'caption-generator' && (
                  <motion.div 
                    key="tab-caption" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-white border border-slate-100 rounded-3xl p-4 md:p-6 shadow-sm"
                  >
                    <div className="mb-4">
                      <span className="text-[10px] font-bold text-pink-650 uppercase tracking-widest bg-pink-100 px-2.5 py-1 rounded-md">Social Clips Subtitle Suite</span>
                      <h1 className="text-xl md:text-2xl font-black mt-2 text-slate-900 tracking-tight">Auto Caption Generator</h1>
                      <p className="text-xs md:text-sm text-slate-550">Configure viral kinetic caption presets (MrBeast, Hormozi, Cod, TikTok) and align transcribing waveforms.</p>
                    </div>
                    <CaptionGeneratorView onAddProject={handleAddProject} />
                  </motion.div>
                )}

                {/* 5. INTERACTIVE MY PROJECTS HUBS */}
                {activeTab === 'projects' && (
                  <motion.div 
                    key="tab-projects" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 bg-white border border-slate-100 rounded-3xl shadow-sm gap-4">
                      <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Projects Hub</h1>
                        <p className="text-sm text-slate-500">Historical database ledger compiling all your generated thumbnails, removed backgrounds, and subtitles.</p>
                      </div>
                      <div className="flex gap-2 font-mono text-[11px] font-bold">
                        <div className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl">
                          Count: {projects.length} Saved
                        </div>
                      </div>
                    </div>

                    {/* Grid wrapper */}
                    {projects.length === 0 ? (
                      <div className="text-center bg-white border border-dashed border-slate-200 rounded-3xl p-16 flex flex-col items-center">
                        <FolderClosed className="w-16 h-16 text-slate-350 mb-4 stroke-[1.5]" />
                        <h3 className="font-bold text-slate-700">Storage Enclave Empty</h3>
                        <p className="text-sm text-slate-450 mt-1 max-w-sm">No creative products have been compiled in the sandbox yet. Launch an AI core engine to compile designs.</p>
                        <div className="flex gap-2 mt-6">
                          <button 
                            onClick={() => setActiveTab('thumbnail-maker')}
                            className="px-4 py-2 text-xs bg-blue-600 text-white font-bold rounded-xl shadow-md cursor-pointer"
                          >
                            Add Thumbnail
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((proj) => (
                          <motion.div 
                            key={proj.id}
                            layout
                            className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm flex flex-col group hover:shadow-md transition-shadow"
                          >
                            {/* Graphic preview */}
                            <div className="aspect-video bg-slate-900 relative overflow-hidden shrink-0">
                              <img referrerPolicy="no-referrer" src={proj.previewUrl} alt={proj.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                              <span className={`absolute top-3 left-3 text-[9px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-lg backdrop-blur-md text-white shadow-md ${
                                proj.type === 'thumbnail' ? 'bg-blue-600/70 border border-blue-450' : 
                                proj.type === 'background' ? 'bg-indigo-600/70 border border-indigo-450' : 
                                'bg-pink-650/70 border border-pink-450'
                              }`}>
                                {proj.type}
                              </span>
                            </div>

                            {/* Details text */}
                            <div className="p-5 flex-1 flex flex-col justify-between">
                              <div>
                                <h3 className="font-bold text-slate-800 text-sm line-clamp-1" title={proj.name}>
                                  {proj.name}
                                </h3>
                                <p className="text-slate-450 text-[11px] font-mono mt-1">Compiled: {proj.createdAt}</p>
                                <p className="text-slate-500 text-xs mt-3 italic line-clamp-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-mono">
                                  {proj.assetDetails || 'Standard creative compile'}
                                </p>
                              </div>

                              <div className="grid grid-cols-2 gap-2 mt-5 border-t border-slate-100 pt-4">
                                <a 
                                  href={proj.previewUrl} 
                                  download={`tbc_${proj.type}_${proj.id}.png`}
                                  onClick={(e) => {
                                    // if static asset url, let it trigger nicely
                                    if(proj.previewUrl.startsWith('http')) {
                                      e.preventDefault();
                                      showToast('🚀 Downloading static graphic simulation...');
                                      window.open(proj.previewUrl, '_blank');
                                    }
                                  }}
                                  className="py-2.5 bg-blue-50 text-blue-600 font-bold text-center text-xs rounded-xl hover:bg-blue-100 transition-all flex items-center justify-center gap-1.5"
                                >
                                  <Download className="w-3.5 h-3.5" /> Save File
                                </a>
                                <button 
                                  onClick={() => handleDeleteProject(proj.id)}
                                  className="py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
                                >
                                  <Trash2 className="w-3.5 h-3.5" /> Delete
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 6. IMMERSIVE SIMULATED AI VOICEOVER SUITE */}
                {activeTab === 'voiceover' && (
                  <motion.div 
                    key="tab-voiceover" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                  >
                    {/* Setup Module (2 cols) */}
                    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm lg:col-span-2 space-y-6">
                      <div>
                        <span className="inline-block text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-2.5 py-1 rounded-md mb-2">Futuristic Speech Synth</span>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">AI Voiceover Generator</h1>
                        <p className="text-sm text-slate-500">Transcribe visual text lines into cinematic hyper-realistic audio accents for video segments instantly.</p>
                      </div>

                      {/* Text Entry input */}
                      <div className="space-y-2">
                        <label className="text-slate-500 text-xs font-bold uppercase tracking-wider font-mono">Input Voiceover Script</label>
                        <textarea 
                          id="voiceover-script-input"
                          rows={4}
                          maxLength={300}
                          placeholder="Type or paste what the AI voice actor should read here... (e.g. 'This is how we generated 10 million views in 5 days!')"
                          className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white text-xs md:text-sm text-slate-800"
                        />
                      </div>

                      {/* Accent selection row */}
                      <div className="space-y-3">
                        <label className="text-slate-550 text-xs font-bold uppercase tracking-wider font-mono block">Choose Voice Model Actor</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {[
                            { name: 'Adam', tone: 'Cinematic Thriller', icon: '🎙️' },
                            { name: 'Bella', tone: 'Energetic Vlog', icon: '🎤' },
                            { name: 'Dexter', tone: 'Tech Analyst', icon: '💻' },
                            { name: 'Gemma', tone: 'Calm Narrative', icon: '🌱' },
                          ].map((v) => (
                            <button
                              key={v.name}
                              onClick={() => {
                                const input = document.getElementById('voiceover-script-input') as HTMLTextAreaElement;
                                if(input) {
                                  // Update actor and prompt
                                  showToast(`Voice actor set to ${v.name} - ${v.tone}`);
                                }
                              }}
                              className="p-3.5 text-center bg-slate-50 border border-slate-201 hover:border-blue-300 rounded-2xl transition-all focus:ring-2 focus:ring-blue-500/20 text-slate-700"
                            >
                              <span className="text-2xl block mb-1">{v.icon}</span>
                              <span className="font-extrabold text-xs block text-slate-800">{v.name}</span>
                              <span className="text-[10px] text-slate-400 font-mono inline-block mt-0.5 leading-none">{v.tone}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Sliders parameters */}
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono text-slate-500 font-bold">
                            <span>SPEED PACING RATIO</span>
                            <span>1.0x</span>
                          </div>
                          <input type="range" min="0.5" max="2.0" step="0.1" defaultValue="1.0" className="w-full accent-blue-600 mt-1" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[11px] font-mono text-slate-500 font-bold">
                            <span>PITCH HIGHLIGHTS</span>
                            <span>Optimal (0)</span>
                          </div>
                          <input type="range" min="-10" max="10" step="1" defaultValue="0" className="w-full accent-blue-600 mt-1" />
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          const input = document.getElementById('voiceover-script-input') as HTMLTextAreaElement;
                          const val = input ? input.value : '';
                          handleCreateVoiceover(val || 'Unlock the brand creative power now!', 'Bella');
                          if(input) input.value = '';
                        }}
                        className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 animate-spin" /> Generate Instant AI Voiceover
                      </button>
                    </div>

                    {/* Historical ledger list (1 col) */}
                    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                      <div className="space-y-5">
                        <h3 className="font-bold text-slate-800 text-sm pb-3 border-b border-slate-100 flex items-center gap-1.5">
                          <Volume2 className="w-5 h-5 text-blue-600" /> Compiled Audio Registry
                        </h3>

                        {voiceovers.length === 0 ? (
                          <p className="text-xs text-slate-400 italic">No audio tracks synthesized yet.</p>
                        ) : (
                          <div className="space-y-3.5 overflow-y-auto max-h-[350px] pr-1">
                            {voiceovers.map((v) => (
                              <div key={v.id} className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs space-y-2">
                                <span className="text-[10px] font-mono text-indigo-600 font-bold">ACTOR: {v.voice}</span>
                                <p className="text-slate-800 italic truncate font-mono">"{v.text}"</p>
                                <div className="flex items-center justify-between text-[11px] text-slate-450 border-t border-slate-200/50 pt-2 font-mono">
                                  <span>Length: {v.length}</span>
                                  <button 
                                    onClick={() => showToast(`🎵 Playing track ${v.id}...`)}
                                    className="text-blue-600 font-bold hover:underline flex items-center gap-1"
                                  >
                                    <Play className="w-3 h-3 fill-current" /> Play
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-slate-100 text-[10.5px] text-slate-400 leading-relaxed font-mono mt-4">
                        💡 TBC voice synthesis leverages client WebSpeech nodes paired with server pre-sampled actors for maximum fidelity.
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 7. REVOLUTIONARY BRAND KIT */}
                {activeTab === 'brand-kit' && (
                  <motion.div 
                    key="tab-brand-kit" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                  >
                    {/* Visual identity customizers */}
                    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
                      <div>
                        <span className="inline-block text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-2.5 py-1 rounded-md mb-2">Creator Cohesive Standard</span>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Consolidated Brand Kit</h1>
                        <p className="text-xs md:text-sm text-slate-500">Lock down your custom colors, font rules, and high CTR graphical assets so that the AI core keeps all generated products matching perfectly.</p>
                      </div>

                      {/* Brand swatches */}
                      <div className="space-y-3">
                        <label className="text-slate-550 text-xs font-bold uppercase tracking-wider font-mono block">Brand Colors Palette</label>
                        <div className="grid grid-cols-3 gap-3">
                          {brandColors.map((color, idx) => (
                            <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col gap-2">
                              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-tight">Swatch {idx+1}</span>
                              <div className="flex items-center gap-2">
                                <input 
                                  type="color" 
                                  value={color}
                                  onChange={(e) => {
                                    const updated = [...brandColors];
                                    updated[idx] = e.target.value;
                                    setBrandColors(updated);
                                  }}
                                  className="w-8 h-8 rounded-lg bg-transparent border-0 cursor-pointer"
                                />
                                <span className="font-mono text-xs font-bold text-slate-800">{color}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Brand typography config */}
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-slate-450 text-[10px] font-bold font-mono uppercase tracking-wider">Display Header Font</label>
                          <select 
                            value={brandFonts.display}
                            onChange={(e) => setBrandFonts(prev => ({ ...prev, display: e.target.value }))}
                            className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs text-slate-800 outline-none"
                          >
                            <option value="Outfit">Outfit (Tech Bold)</option>
                            <option value="Space Grotesk">Space Grotesk (SaaS Display)</option>
                            <option value="Playfair Display">Playfair (Sleek Serif)</option>
                            <option value="Impact">Impact (Viral Burst)</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-slate-450 text-[10px] font-bold font-mono uppercase tracking-wider">Body Typography</label>
                          <select 
                            value={brandFonts.body}
                            onChange={(e) => setBrandFonts(prev => ({ ...prev, body: e.target.value }))}
                            className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs text-slate-800 outline-none"
                          >
                            <option value="Inter">Inter (Swiss Clean)</option>
                            <option value="JetBrains Mono">JetBrains Mono (Futuristic Tech)</option>
                            <option value="Helvetica">Helvetica (Neutral Neo)</option>
                          </select>
                        </div>
                      </div>

                      {/* Brand Logo Picker */}
                      <div className="space-y-2">
                        <label className="text-slate-550 text-xs font-bold uppercase tracking-wider font-mono block">Anchor Logo Visual Representation</label>
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                          <div className="w-14 h-14 bg-white border border-slate-200 rounded-xl overflow-hidden shrink-0 shadow-sm">
                            {brandLogo ? (
                              <img src={brandLogo} alt="Logo" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400 text-xs">No Icon</div>
                            )}
                          </div>
                          <div>
                            <input 
                              type="file" 
                              id="logo-picker-upload"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if(file) {
                                  const reader = new FileReader();
                                  reader.onload = (ev) => {
                                    if(ev.target?.result) {
                                      setBrandLogo(ev.target.result as string);
                                      showToast('🎉 Custom Brand Kit Logo lock-in confirmed!');
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                            <div className="flex gap-2">
                              <button 
                                onClick={() => document.getElementById('logo-picker-upload')?.click()}
                                className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 text-[11px] font-bold rounded-lg cursor-pointer"
                              >
                                Upload Brand Mark
                              </button>
                              {brandLogo && (
                                <button 
                                  onClick={() => setBrandLogo(null)}
                                  className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-500 text-[11px] font-bold rounded-lg cursor-pointer"
                                >
                                  Clear
                                </button>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-450 mt-1.5">PNG, JPG, or SVG. Maximum file upload limit: 5 MB.</p>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          showToast('💾 Global identity kit consolidated in local sandbox cache memory!');
                        }}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Check className="w-4 h-4" /> Save Brand Identity Parameters
                      </button>
                    </div>

                    {/* Previews Canvas mock */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-6 relative overflow-hidden flex flex-col justify-between">
                      {/* background decoration circle */}
                      <div className="absolute bottom-[-100px] right-[-100px] w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                      <div className="space-y-4">
                        <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/15 px-2.5 py-1 rounded-md">Real-Time Core Sandbox Auditing</span>
                        <h3 className="text-lg font-bold">Dynamic Alignment Guide Preview</h3>
                        <p className="text-xs text-slate-400">See how colors and logo anchors look styled together inside simulation structures:</p>

                        {/* Video Card simulator */}
                        <div className="p-4 bg-slate-950/60 rounded-3xl border border-slate-800/80 max-w-sm mx-auto space-y-3 shadow-2xl relative">
                          <div className="aspect-video bg-gradient-to-tr from-slate-950 to-[#0e1630] rounded-2xl relative overflow-hidden flex items-center justify-center border border-white/5">
                            {brandLogo && (
                              <img src={brandLogo} alt="brand overlay" className="absolute top-2.5 left-2.5 w-7 h-7 rounded-lg border border-white/10 shadow-md" />
                            )}
                            <div className="absolute top-2 right-2 flex gap-1">
                              {brandColors.map((col, i) => (
                                <span key={i} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col }} />
                              ))}
                            </div>
                            <h4 className="text-center font-bold px-4" style={{ fontFamily: brandFonts.display, color: brandColors[0] }}>
                              PROMO TITLE HEADING
                            </h4>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                            <p className="text-[10px] font-mono text-slate-400 italic">Alignment constraints: Confirmed</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/5 border border-white/5 p-4 rounded-2xl text-[11px] leading-relaxed text-slate-400 font-mono">
                        🚩 AI systems utilize these font values inside the Thumbnail and Subtitles layouts dynamically!
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 8. DETAILED EXPORTS TABLE LEDGER */}
                {activeTab === 'exports' && (
                  <motion.div 
                    key="tab-exports" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-2.5 py-1 rounded-md mb-2">Compiled Deliverables Ledger</span>
                      <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Historical Exports</h1>
                      <p className="text-sm text-slate-500">Full auditable ledger cataloging complete download records from active creator engine components.</p>
                    </div>

                    <div className="overflow-x-auto min-h-[250px]">
                      <table className="w-full text-left text-xs text-slate-650 border-collapse">
                        <thead>
                          <tr className="text-slate-400 border-b border-slate-100 text-[10.5px] font-bold uppercase tracking-wider bg-slate-50">
                            <th className="py-3 px-4">ITEM DESIGNATION</th>
                            <th className="py-3 px-4">TYPE</th>
                            <th className="py-3 px-4">TIMESTAMP</th>
                            <th className="py-3 px-4">FILE CONFIGURATION</th>
                            <th className="py-3 px-4 text-right">ACTION</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {projects.map((proj) => (
                            <tr key={proj.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="py-3.5 px-4 font-bold text-slate-800">{proj.name}</td>
                              <td className="py-3.5 px-4">
                                <span className={`px-2 py-0.5 text-[9px] font-bold tracking-wide uppercase rounded-md ${
                                  proj.type === 'thumbnail' ? 'bg-blue-100 text-blue-700' :
                                  proj.type === 'background' ? 'bg-indigo-100 text-indigo-700' :
                                  'bg-pink-100 text-pink-700'
                                }`}>
                                  {proj.type}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-slate-500 font-mono">{proj.createdAt}</td>
                              <td className="py-3.5 px-4 text-slate-500 font-mono">1280x720 PNG / Stable Build</td>
                              <td className="py-3.5 px-4 text-right">
                                <button 
                                  onClick={() => showToast(`💾 Exporting ${proj.name} files directly...`)}
                                  className="text-blue-600 font-bold hover:underline font-mono"
                                >
                                  Download Asset
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* 9. SECURE SUPPORT FORM AND HISTORY */}
                {activeTab === 'support' && (
                  <motion.div 
                    key="tab-support" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                  >
                    {/* Submit ticket (2 cols) */}
                    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm lg:col-span-2 space-y-6">
                      <div>
                        <span className="inline-block text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-2.5 py-1 rounded-md mb-2">Concierge Developer Support</span>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Submit Help Ticket</h1>
                        <p className="text-sm text-slate-500">Need specific developer configuration support? Our system connects directly with the standby engineers.</p>
                      </div>

                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          const subInput = document.getElementById('ticket-subject-node') as HTMLInputElement;
                          const catSelect = document.getElementById('ticket-cat-node') as HTMLSelectElement;
                          const msgInput = document.getElementById('ticket-message-node') as HTMLTextAreaElement;
                          if (subInput && catSelect && msgInput) {
                            handleCreateTicket(subInput.value, catSelect.value, msgInput.value);
                            subInput.value = '';
                            msgInput.value = '';
                          }
                        }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-xs font-semibold">Message Subject Header</label>
                            <input 
                              type="text" 
                              required
                              id="ticket-subject-node"
                              placeholder="e.g., Cannot resolve API key for Gemini models"
                              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-xs md:text-sm outline-none"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-slate-500 text-xs font-semibold">Inquiries Category</label>
                            <select 
                              id="ticket-cat-node"
                              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 text-xs md:text-sm text-slate-800 rounded-xl outline-none"
                            >
                              <option value="Technical Node">Technical (API, sandbox triggers)</option>
                              <option value="Feature Expansion">Feature Expansion</option>
                              <option value="Account Billing">Account Billing / Free plans</option>
                              <option value="General Query">General Inquiry</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-slate-550 text-xs font-semibold">Elaborate Detailed Narrative</label>
                          <textarea 
                            required
                            id="ticket-message-node"
                            rows={5}
                            placeholder="Detail your request, sandbox status logs, or features constraints clearly here..."
                            className="w-full p-4 bg-slate-50 border border-slate-200 focus:bg-white rounded-2xl text-xs md:text-sm outline-none"
                          />
                        </div>

                        <button 
                          type="submit"
                          className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-2"
                        >
                          <Send className="w-4 h-4" /> Submit Security Assistance Ticket
                        </button>
                      </form>
                    </div>

                    {/* Tickets Ledger list (1 col) */}
                    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                      <div className="space-y-5">
                        <h3 className="font-bold text-slate-800 text-sm pb-3 border-b border-slate-100 flex items-center gap-1.5">
                          <HelpCircle className="w-5 h-5 text-blue-600" /> Standby Ticket History
                        </h3>

                        <div className="space-y-3 overflow-y-auto max-h-[350px] pr-1">
                          {tickets.map((t) => (
                            <div key={t.id} className="p-3.5 bg-slate-50 border border-slate-200/60 rounded-2xl space-y-2">
                              <div className="flex justify-between items-center text-[10px] font-bold font-mono">
                                <span className="text-slate-400">ID: {t.id}</span>
                                <span className={`px-2 py-0.5 rounded-full ${
                                  t.status === 'Open' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                                }`}>
                                  {t.status}
                                </span>
                              </div>
                              <h4 className="font-bold text-slate-800 text-xs line-clamp-2">{t.subject}</h4>
                              <div className="flex justify-between text-[10px] font-mono text-slate-450 border-t border-slate-200/50 pt-2">
                                <span>{t.category}</span>
                                <span>{t.date}</span>
                              </div>
                              {t.status === 'Replied' && (
                                <div className="mt-2.5 p-2 bg-indigo-50/50 border border-indigo-100 text-[10px] text-indigo-700 rounded-xl leading-relaxed">
                                  <strong>TBC Standby Hub:</strong> We checked your request and verified that all premium models can be loaded. Everything is 100% free!
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 text-[10.5px] text-slate-400 leading-relaxed font-mono mt-4">
                        ☎️ Security and developer standby support is active 24/7.
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 10. DYNAMIC FEEDBACK STAR MODAL FORM */}
                {activeTab === 'feedback' && (
                  <motion.div 
                    key="tab-feedback" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                    className="max-w-xl mx-auto bg-white border border-slate-100 rounded-3xl p-6 md:p-8 text-center shadow-lg space-y-6"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-3 py-1 rounded-full mb-3">Continuous Performance Tuning</span>
                      <h1 className="text-2xl font-black text-slate-900 tracking-tight">Send Sandbox Feedback</h1>
                      <p className="text-xs md:text-sm text-slate-500 max-w-sm mx-auto mt-1.5">How satisfies are you with TBC\'s automated creator capabilities? Let us know!</p>
                    </div>

                    {/* Interactive faces */}
                    <div className="flex justify-center gap-4 py-2">
                      {[
                        { score: 1, label: '😭' },
                        { score: 2, label: '😕' },
                        { score: 3, label: '😐' },
                        { score: 4, label: '🙂' },
                        { score: 5, label: '🚀' },
                      ].map((f) => (
                        <button
                          key={f.score}
                          type="button"
                          onClick={() => {
                            showToast(`👍 Selected satisfaction rate: ${f.score} / 5!`);
                          }}
                          className="text-4xl hover:scale-120 transition-transform p-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-2xl cursor-pointer"
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-slate-500 text-xs font-semibold">Narrative Feedback (optional)</label>
                      <textarea 
                        id="feedback-text-node"
                        rows={4}
                        placeholder="Please write down suggestions, criticisms, style improvements, or template ideas..."
                        className="w-full p-4 bg-slate-50 border border-slate-100 focus:bg-white rounded-2xl text-xs md:text-sm outline-none"
                      />
                    </div>

                    <button
                      onClick={() => {
                        const txt = document.getElementById('feedback-text-node') as HTMLTextAreaElement;
                        if(txt) txt.value = '';
                        showToast('🎉 Massive appreciation! Your review logs were compiled.');
                      }}
                      className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-bold text-xs rounded-xl shadow-lg cursor-pointer"
                    >
                      Transmit Feedback Evaluation
                    </button>
                  </motion.div>
                )}

                {/* 11. COMBINED INTEGRATED SETTINGS & SECURITY AUDIT SYSTEM */}
                {activeTab === 'settings' && (
                  <motion.div 
                    key="tab-settings" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <DashboardView 
                      user={user} 
                      onUpdateUser={handleUpdateUser} 
                      onLogout={handleLogout}
                      activeTab="settings"
                      onNavigateTab={(tab) => setActiveTab(tab)}
                      projects={projects}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>
          </div>
        </div>
      )}
    </div>
  );
}
