/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Sliders, 
  Terminal, 
  TrendingUp, 
  ShieldAlert, 
  Zap, 
  Plus,
  RefreshCw,
  Search,
  CheckCircle,
  ToggleLeft,
  Settings,
  Megaphone,
  Globe,
  Trash2,
  Calendar,
  Layers,
  Save,
  Activity
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { WebsiteSettings, Announcement } from '../types';

interface AdminPanelProps {
  settings: WebsiteSettings;
  setSettings: (settings: WebsiteSettings) => void;
  announcements: Announcement[];
  setAnnouncements: (announcements: Announcement[]) => void;
  features: {
    thumbnailMaker: boolean;
    backgroundRemover: boolean;
    captionGenerator: boolean;
  };
  setFeatures: (features: {
    thumbnailMaker: boolean;
    backgroundRemover: boolean;
    captionGenerator: boolean;
  }) => void;
  projectsCount: number;
  pageViews: number;
}

// Mock system users initially with credit references removed
const INITIAL_DEMO_USERS = [
  { id: 'u1', name: 'Tak Khan', email: 'takakhan766@gmail.com', role: 'Administrator', active: true, joined: '2026-05-30' },
  { id: 'u2', name: 'John Doe', email: 'john@creativework.co', role: 'Creator', active: true, joined: '2026-05-12' },
  { id: 'u3', name: 'Niko Bellic', email: 'niko@libertybell.com', role: 'Creator', active: true, joined: '2026-05-24' },
  { id: 'u4', name: 'Grace Hopper', email: 'grace@compilers.org', role: 'Creator', active: true, joined: '2026-05-01' },
  { id: 'u5', name: 'Spam Accounts', email: 'spam@botmail.net', role: 'Creator', active: false, joined: '2026-05-29' }
];

// Page Views Analytics Time Series
const VISITOR_TRAFFIC_DATA = [
  { month: 'May 26', desktopViews: 3200, mobileViews: 1400 },
  { month: 'May 27', desktopViews: 4100, mobileViews: 1950 },
  { month: 'May 28', desktopViews: 5400, mobileViews: 2200 },
  { month: 'May 29', desktopViews: 6200, mobileViews: 2800 },
  { month: 'May 30', desktopViews: 7100, mobileViews: 3300 },
];

export default function AdminPanel({
  settings,
  setSettings,
  announcements,
  setAnnouncements,
  features,
  setFeatures,
  projectsCount,
  pageViews
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'users' | 'settings' | 'broadcasts' | 'features'>('analytics');
  const [users, setUsers] = useState(INITIAL_DEMO_USERS);
  const [userSearchText, setUserSearchText] = useState('');
  
  // Announcement Form State
  const [newTitle, setNewTitle] = useState('');
  const [newMessage, setNewMessage] = useState('');

  // Website Settings Form State
  const [siteNameForm, setSiteNameForm] = useState(settings.siteName);
  const [siteDescForm, setSiteDescForm] = useState(settings.siteDescription);
  const [supportEmailForm, setSupportEmailForm] = useState(settings.supportEmail);
  const [maintenanceForm, setMaintenanceForm] = useState(settings.maintenanceMode);
  const [allowedSizeForm, setAllowedSizeForm] = useState(settings.allowedUploadSizeMb);

  // Sync internal form settings with global settings props
  useEffect(() => {
    setSiteNameForm(settings.siteName);
    setSiteDescForm(settings.siteDescription);
    supportEmailForm || setSupportEmailForm(settings.supportEmail);
    setMaintenanceForm(settings.maintenanceMode);
    setAllowedSizeForm(settings.allowedUploadSizeMb);
  }, [settings]);

  // Administrative telemetry logs State
  const [logs, setLogs] = useState<string[]>([
    '[INIT] Administrative Console online. Fetching system status...',
    '[CONFIG] Loaded database bindings. Firebase firestore.rules deployed properly.',
    '[WHISPER-STT] Audio transcribing pipeline connection secure on API gateway.',
    '[GEMINI-CORE] Model diagnostics evaluate successfully (latency: 184ms).'
  ]);

  useEffect(() => {
    // Dynamically feed simulation administrative telemetry items
    const items = [
      '[AUDIT] Simulated audit of user profiles executed correctly',
      '[TRANSPARENCY] Processed transparent contour edge refinement mask (0.42s)',
      '[ROUTING] Handled page navigation cycle for dashboard views',
      '[ANNOUNCEMENTS] sitewide announcement broadcast updated successfully',
      '[SYSTEM] Heartbeat status returned valid on thread pool gateway',
      '[SECURITY] Session key validated safely in credential headers.'
    ];

    const timer = setInterval(() => {
      const randomItem = items[Math.floor(Math.random() * items.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLogs((prev) => [`[${timestamp}] ${randomItem}`, ...prev.slice(0, 15)]);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const handleToggleUserActive = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, active: !u.active } : u));
    const user = users.find(u => u.id === id);
    if (user) {
      const action = user.active ? 'SUSPENDED' : 'UNSUSPENDED';
      setLogs(prev => [`[${new Date().toLocaleTimeString()}] [ADMIN] ${action} creator user: ${user.email}`, ...prev]);
    }
  };

  const handleSaveWebsiteSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings({
      siteName: siteNameForm,
      siteDescription: siteDescForm,
      supportEmail: supportEmailForm,
      maintenanceMode: maintenanceForm,
      allowedUploadSizeMb: allowedSizeForm
    });
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] [SETTINGS] Site settings updated. SiteName: ${siteNameForm}`, ...prev]);
    alert('Website Settings successfully persisted in global state.');
  };

  const handlePublishAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim()) return;

    const newAnno: Announcement = {
      id: `ann_${Date.now()}`,
      title: newTitle,
      message: newMessage,
      createdAt: new Date().toISOString().split('T')[0],
      isActive: true
    };

    setAnnouncements([newAnno, ...announcements]);
    setNewTitle('');
    setNewMessage('');
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] [ANNOUNCEMENT] Published: "${newAnno.title}"`, ...prev]);
  };

  const handleToggleAnnouncementActive = (id: string) => {
    setAnnouncements(announcements.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] [ANNOUNCEMENT] Toggled visibility of campaign: ${id}`, ...prev]);
  };

  const handlePurgeAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] [ANNOUNCEMENT] Purged announcement from stream: ${id}`, ...prev]);
  };

  const handleToggleFeature = (key: 'thumbnailMaker' | 'backgroundRemover' | 'captionGenerator') => {
    const newVal = !features[key];
    setFeatures({
      ...features,
      [key]: newVal
    });
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] [FEATURE] Toggled flag "${key}" to: ${newVal}`, ...prev]);
  };

  const filteredUsers = users.filter((u) => 
    u.name.toLowerCase().includes(userSearchText.toLowerCase()) || 
    u.email.toLowerCase().includes(userSearchText.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-white space-y-10">
      {/* Platform Admin Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-red-950/20 via-slate-900 to-transparent p-6 rounded-3xl border border-red-500/10">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-2 tracking-tight">
            <ShieldAlert className="text-red-400 w-8 h-8 animate-pulse" />
            <span>Administrator Control Hub</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1 leading-relaxed">
            Site settings, features flags toggling, dynamic dashboard announcements publishing, and core analytics indexes are managed here on client state.
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/60 font-mono text-xs text-red-350">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Active Session: admin@tbc.free</span>
        </div>
      </div>

      {/* Numerical Metrics Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-400 font-mono text-[10px] uppercase font-bold">
            <span>Website traffic</span>
            <Globe className="w-4 h-4 text-emerald-400" />
          </div>
          <h3 className="text-3xl font-black text-slate-100 mt-2 font-mono">{pageViews + 4022}</h3>
          <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 mt-1 leading-none">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18.3% versus active cycle average</span>
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-400 font-mono text-[10px] uppercase font-bold">
            <span>Platform scale</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <h3 className="text-3xl font-black text-slate-100 mt-2 font-mono">{users.length + 1420}</h3>
          <span className="text-[10px] text-indigo-400 font-mono flex items-center gap-1 mt-1 leading-none">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>All credentials fully verified</span>
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-400 font-mono text-[10px] uppercase font-bold">
            <span>Total Projects Created</span>
            <Layers className="w-4 h-4 text-amber-400" />
          </div>
          <h3 className="text-3xl font-black text-slate-100 mt-2 font-mono">{projectsCount + 440}</h3>
          <span className="text-[10px] text-amber-400 font-mono flex items-center gap-1 mt-1 leading-none">
            <span>Uncapped system compile queues</span>
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-400 font-mono text-[10px] uppercase font-bold">
            <span>Flag states</span>
            <Sliders className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-[10px] font-mono mt-3 uppercase text-purple-300 font-bold">
            {Object.values(features).filter(Boolean).length} / 3 Tools Online
          </p>
        </div>
      </div>

      {/* Secondary Administration Tabs Section */}
      <div className="flex gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 max-w-2xl overflow-x-auto whitespace-nowrap">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeTab === 'analytics' ? 'bg-indigo-600 font-bold border border-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Dashboard & Analytics</span>
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeTab === 'users' ? 'bg-indigo-600 font-bold border border-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>User Directory</span>
        </button>
        <button
          onClick={() => setActiveTab('broadcasts')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeTab === 'broadcasts' ? 'bg-indigo-600 font-bold border border-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>Announcements</span>
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeTab === 'settings' ? 'bg-indigo-600 font-bold border border-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Website Settings</span>
        </button>
        <button
          onClick={() => setActiveTab('features')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
            activeTab === 'features' ? 'bg-indigo-600 font-bold border border-indigo-500 text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ToggleLeft className="w-4 h-4" />
          <span>Feature Management</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Core dynamic administration panels depending on selected tab */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {activeTab === 'analytics' && (
              <motion.div 
                key="analytics"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-6"
              >
                <div>
                  <h3 className="font-extrabold text-slate-200 text-lg flex items-center gap-2">
                    <Activity className="text-emerald-400 w-5 h-5" />
                    <span>Website Traffic & Analytics Feed</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Platform-wide desktop versus mobile engagement metrics plotted over time.</p>
                </div>

                <div className="w-full h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={VISITOR_TRAFFIC_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
                      <YAxis stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(5, 5, 7, 0.95)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255, 255, 255, 0.15)', borderRadius: '12px' }}
                        labelStyle={{ fontSize: '11px', color: '#94a3b8', fontFamily: 'monospace' }}
                        itemStyle={{ fontSize: '12px', color: '#e2e8f0' }}
                      />
                      <Bar dataKey="desktopViews" fill="#6366f1" radius={[4, 4, 0, 0]} name="Desktop Visitors" />
                      <Bar dataKey="mobileViews" fill="#a855f7" radius={[4, 4, 0, 0]} name="Mobile Visitors" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}

            {activeTab === 'users' && (
              <motion.div 
                key="users"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-extrabold text-slate-200 text-lg">Creator Directory</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Control mock registration accounts and suspend platform login credentials.</p>
                  </div>

                  <div className="relative w-full sm:w-60">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      id="admin-search-users"
                      type="text"
                      placeholder="Filter by name or email..."
                      value={userSearchText}
                      onChange={(e) => setUserSearchText(e.target.value)}
                      className="w-full bg-black/40 pl-9 pr-4 py-2 border border-white/10 rounded-xl text-xs text-slate-200 outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300 font-mono">
                    <thead className="bg-black/40 border-b border-white/10 text-slate-550 uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-3.5">Creator Identity</th>
                        <th className="p-3.5">Role</th>
                        <th className="p-3.5">Joined Date</th>
                        <th className="p-3.5 text-center">Status</th>
                        <th className="p-3.5 text-right">Action Toggle</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredUsers.map((item) => (
                        <tr key={item.id} className="hover:bg-white/5 transition-all">
                          <td className="p-3.5">
                            <p className="font-semibold text-slate-100">{item.name}</p>
                            <span className="text-[10px] text-slate-400 font-normal">{item.email}</span>
                          </td>
                          <td className="p-3.5 text-xs font-semibold capitalize text-indigo-300">
                            {item.role}
                          </td>
                          <td className="p-3.5 text-slate-400">
                            {item.joined}
                          </td>
                          <td className="p-3.5 text-center">
                            <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded leading-none ${item.active ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                              {item.active ? 'ACTIVE' : 'SUSPENDED'}
                            </span>
                          </td>
                          <td className="p-3.5 text-right">
                            <button
                              onClick={() => handleToggleUserActive(item.id)}
                              className={`px-3 py-1.5 border rounded text-[10px] font-bold cursor-pointer transition-all ${item.active ? 'bg-rose-500/15 border-rose-500/30 text-rose-400 hover:bg-rose-500/25' : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25'}`}
                            >
                              {item.active ? 'Suspend' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'broadcasts' && (
              <motion.div 
                key="broadcasts"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-6"
              >
                <div>
                  <h3 className="font-extrabold text-slate-200 text-lg flex items-center gap-2">
                    <Megaphone className="text-indigo-400 w-5 h-5" />
                    <span>Dynamic Announcement System</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Submit new announcements to be broadcast instantly in user dashboards.</p>
                </div>

                {/* Form to append new announcements props */}
                <form onSubmit={handlePublishAnnouncement} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400">Announcement Title</label>
                    <input
                      type="text"
                      placeholder="e.g. 🎉 Platform Upgrade Complete!"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 p-3 rounded-xl text-xs text-white outline-none focus:border-indigo-500 font-sans"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400">Content Message</label>
                    <textarea
                      placeholder="Input Markdown or descriptive announcement text for creators..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      rows={3}
                      className="w-full bg-black/40 border border-white/10 p-3 rounded-xl text-xs text-white outline-none focus:border-indigo-500 font-sans resize-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Publish Announcement sitewide</span>
                  </button>
                </form>

                {/* Listing of announcements */}
                <div className="pt-4 border-t border-white/10 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-400">Active campaigns</h4>
                  {announcements.length === 0 ? (
                    <p className="text-xs text-slate-400">No active system broadcasts logged.</p>
                  ) : (
                    <div className="space-y-3">
                      {announcements.map((anno) => (
                        <div key={anno.id} className="p-4 rounded-xl bg-black/25 border border-white/5 flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono font-bold tracking-widest text-indigo-400 uppercase">
                              {anno.isActive ? '● Active Live' : '○ Standby'}
                            </span>
                            <h5 className="font-extrabold text-slate-200 text-sm">{anno.title}</h5>
                            <p className="text-xs text-slate-400 leading-relaxed font-sans">{anno.message}</p>
                            <span className="text-[10px] text-slate-500 font-mono block mt-2">{anno.createdAt}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => handleToggleAnnouncementActive(anno.id)}
                              className={`px-2 py-1 border rounded text-[10px] font-mono leading-none cursor-pointer ${
                                anno.isActive 
                                  ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' 
                                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                              }`}
                            >
                              {anno.isActive ? 'Deactivate' : 'Activate'}
                            </button>
                            <button
                              onClick={() => handlePurgeAnnouncement(anno.id)}
                              className="p-1 hover:bg-rose-500/15 text-rose-400 border border-white/5 hover:border-rose-500/20 rounded cursor-pointer transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-6"
              >
                <div>
                  <h3 className="font-extrabold text-slate-200 text-lg flex items-center gap-2">
                    <Globe className="text-emerald-400 w-5 h-5" />
                    <span>Website Settings Control panel</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Preserved metadata configurations reflecting immediately on layout wrappers.</p>
                </div>

                <form onSubmit={handleSaveWebsiteSettings} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400">Site Branding Name</label>
                      <input
                        type="text"
                        value={siteNameForm}
                        onChange={(e) => setSiteNameForm(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 p-3 rounded-xl text-xs text-white outline-none focus:border-indigo-500 font-semibold"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400">Support Email Node</label>
                      <input
                        type="email"
                        value={supportEmailForm}
                        onChange={(e) => setSupportEmailForm(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 p-3 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400">Meta Site Description Text</label>
                    <input
                      type="text"
                      value={siteDescForm}
                      onChange={(e) => setSiteDescForm(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 p-3 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400">Max Allowed Upload Bounds (MB)</label>
                      <input
                        type="number"
                        value={allowedSizeForm}
                        onChange={(e) => setAllowedSizeForm(Number(e.target.value))}
                        className="w-full bg-black/40 border border-white/10 p-3 rounded-xl text-xs text-white outline-none focus:border-indigo-500 font-mono"
                        required
                      />
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-black/20 rounded-xl border border-white/5 mt-6 cursor-pointer" onClick={() => setMaintenanceForm(!maintenanceForm)}>
                      <input
                        type="checkbox"
                        checked={maintenanceForm}
                        onChange={() => {}}
                        className="rounded border-slate-700 bg-slate-800 text-indigo-600 focus:ring-indigo-500 cursor-pointer w-4 h-4"
                      />
                      <div>
                        <p className="text-xs font-bold text-slate-200">Force Maintenance mode</p>
                        <p className="text-[9px] text-slate-500 font-mono">Locks creative studio workspace fields for overhaul</p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer transition-all pt-3 inline-flex"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Website settings</span>
                  </button>
                </form>
              </motion.div>
            )}

            {activeTab === 'features' && (
              <motion.div 
                key="features"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-6"
              >
                <div>
                  <h3 className="font-extrabold text-slate-200 text-lg flex items-center gap-2">
                    <Sliders className="text-purple-400 w-5 h-5" />
                    <span>Feature Management Switchboard</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Activate or deactivate specific modules platform-wide instantly. If deactivated, users are locked until switched back.</p>
                </div>

                <div className="space-y-4 font-mono text-xs">
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-black/40 border border-white/5 transition-all hover:bg-black/60">
                    <div>
                      <p className="font-bold text-slate-200">AI Thumbnail Maker Tool</p>
                      <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">Let users design custom high-CTR templates directly matching original specs</p>
                    </div>
                    <button
                      id="admin-toggle-thumbnail"
                      onClick={() => handleToggleFeature('thumbnailMaker')}
                      className={`w-10 h-5 rounded-full relative p-0.5 cursor-pointer transition-colors ${features.thumbnailMaker ? 'bg-indigo-500' : 'bg-slate-900 border border-slate-800'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${features.thumbnailMaker ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  <div className="flex justify-between items-center p-4 rounded-2xl bg-black/40 border border-white/5 transition-all hover:bg-black/60">
                    <div>
                      <p className="font-bold text-slate-200">AI Background Remover Engine</p>
                      <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">Let users drop custom human/animal silhouettes and download HD transparent PNGs</p>
                    </div>
                    <button
                      id="admin-toggle-bgrem"
                      onClick={() => handleToggleFeature('backgroundRemover')}
                      className={`w-10 h-5 rounded-full relative p-0.5 cursor-pointer transition-colors ${features.backgroundRemover ? 'bg-indigo-500' : 'bg-slate-900 border border-slate-800'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${features.backgroundRemover ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  <div className="flex justify-between items-center p-4 rounded-2xl bg-black/40 border border-white/5 transition-all hover:bg-black/60">
                    <div>
                      <p className="font-bold text-slate-200">AI Auto Caption Generator Tool</p>
                      <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">Let users drop custom MP4/WebM arrays and compile timed vocal transcripts</p>
                    </div>
                    <button
                      id="admin-toggle-caption"
                      onClick={() => handleToggleFeature('captionGenerator')}
                      className={`w-10 h-5 rounded-full relative p-0.5 cursor-pointer transition-colors ${features.captionGenerator ? 'bg-indigo-500' : 'bg-slate-900 border border-slate-800'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${features.captionGenerator ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Telemetry Node Logger (Sidebar element on desk, below on mobile) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl space-y-4">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-1.5 border-b border-white/10 pb-3">
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span>SaaS System Telemetry Logs</span>
            </h3>
            
            <div className="bg-black/40 p-4 rounded-xl border border-white/5 font-mono text-[10px] text-indigo-300 space-y-2 h-72 overflow-y-auto pr-2 scrollbar-thin">
              {logs.map((log, index) => (
                <div key={index} className="flex gap-2 pb-1.5 border-b border-white/5 last:border-b-0">
                  <span className="text-slate-600 font-semibold shrink-0">◇</span>
                  <p className="break-all whitespace-pre-wrap leading-relaxed">{log}</p>
                </div>
              ))}
            </div>
            
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mt-1">
              <span>Status: Live Broadcast tracking</span>
              <span>Buffer: 16 items</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
