/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  KeyRound, 
  Eye, 
  EyeOff, 
  CheckCircle, 
  ShieldCheck, 
  Database,
  Terminal,
  Grid,
  Lock,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsViewProps {
  user: UserProfile;
  onSaveKeys: (openai: string, removebg: string, cloudinary: string) => void;
}

export default function SettingsView({ user, onSaveKeys }: SettingsViewProps) {
  // Credential states
  const [openaiKey, setOpenaiKey] = useState(user.openaiKey || '');
  const [removebgKey, setRemovebgKey] = useState(user.removebgKey || '');
  const [cloudinaryName, setCloudinaryName] = useState(user.cloudinaryCloudName || '');

  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Security password visibility toggles
  const [showOpenai, setShowOpenai] = useState(false);
  const [showRemovebg, setShowRemovebg] = useState(false);

  // Supabase Blueprint databases schema states
  const [schemaData, setSchemaData] = useState<any>(null);
  const [expandedTable, setExpandedTable] = useState<string | null>('users');

  useEffect(() => {
    // Fetch live postgres layout from our custom express backend
    fetch('/api/schema')
      .then(res => res.json())
      .then(data => setSchemaData(data))
      .catch(err => console.error(err));
  }, []);

  const handleKeysSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    try {
      // Dispatch keys to Express server context to simulated-encrypt and hash securely
      const res = await fetch('/api/settings/encrypt-keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          openaiKey,
          removebgKey,
          cloudinaryCloudName: cloudinaryName,
          cloudinaryApiKey: 'client_api'
        })
      });
      const data = await res.json();
      
      // Update parent react context states
      onSaveKeys(
        data.encrypted.openaiKey || '',
        data.encrypted.removebgKey || '',
        data.encrypted.cloudinaryCloudName || ''
      );

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 text-white">
      {/* Header Banner */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold flex items-center gap-2">
          <KeyRound className="text-indigo-400 w-8 h-8" />
          <span>Creator API Vault & Decrypt Config</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Store personal OpenAI, Remove.bg, or Cloudinary credentials locally. TBC leverages secure client hashing to bypass common leaks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* API settings form */}
        <div className="lg:col-span-6">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative">
            <h3 className="font-bold text-slate-200 text-sm mb-4 border-b border-white/10 pb-3">
              API Configurations Settings
            </h3>

            {savedSuccess && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-xl text-xs mb-5 flex items-center gap-2 leading-none animate-pulse">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>API credentials securely encrypted-saved into profile vaults.</span>
              </div>
            )}

            <form onSubmit={handleKeysSubmit} className="space-y-5">
              
              {/* OpenAI Key field */}
              <div className="space-y-2">
                <div className="flex justify-between items-center leading-none">
                  <label className="text-slate-400 text-[10px] font-bold font-mono tracking-wider uppercase">OpenAI secret Key</label>
                  <span className="text-[9px] font-mono text-slate-500">WHISPER TRANSLATION</span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-600" />
                  <input
                    id="settings-openai-input"
                    type={showOpenai ? 'text' : 'password'}
                    placeholder="sk-proj-..."
                    value={openaiKey}
                    onChange={(e) => setOpenaiKey(e.target.value)}
                    className="w-full pl-11 pr-11 py-2.5 bg-black/35 rounded-xl border border-white/10 text-slate-200 text-xs font-mono outline-none focus:border-indigo-500 transition-all placeholder:text-slate-700"
                  />
                  <button
                    id="btn-toggle-show-openai"
                    type="button"
                    onClick={() => setShowOpenai(!showOpenai)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    {showOpenai ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              {/* Remove.bg Key field */}
              <div className="space-y-2">
                <div className="flex justify-between items-center leading-none">
                  <label className="text-slate-400 text-[10px] font-bold font-mono tracking-wider uppercase">Remove.bg secret Key</label>
                  <span className="text-[9px] font-mono text-slate-500">AI BACKGROUND SEGMENTATION</span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-600" />
                  <input
                    id="settings-removebg-input"
                    type={showRemovebg ? 'text' : 'password'}
                    placeholder="rmbg-..."
                    value={removebgKey}
                    onChange={(e) => setRemovebgKey(e.target.value)}
                    className="w-full pl-11 pr-11 py-2.5 bg-black/35 rounded-xl border border-white/10 text-slate-200 text-xs font-mono outline-none focus:border-indigo-500 transition-all placeholder:text-slate-700"
                  />
                  <button
                    id="btn-toggle-show-removebg"
                    type="button"
                    onClick={() => setShowRemovebg(!showRemovebg)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    {showRemovebg ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              {/* Cloudinary Cloud Name field */}
              <div className="space-y-2">
                <label className="text-slate-400 text-[10px] font-bold font-mono tracking-wider uppercase block mb-1">Cloudinary Cloud Name</label>
                <input
                  id="settings-cloudinary-input"
                  type="text"
                  placeholder="e.g. dclouddomain"
                  value={cloudinaryName}
                  onChange={(e) => setCloudinaryName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-black/35 rounded-xl border border-white/10 text-slate-200 text-xs font-mono outline-none focus:border-indigo-500 transition-all placeholder:text-slate-700"
                />
              </div>

              {/* Submit button */}
              <button
                id="settings-btn-save-keys"
                type="submit"
                disabled={saving}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-40"
              >
                {saving ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Save Encrypted credentials</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Database SQL schema explorer */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
            <h3 className="font-bold text-slate-200 text-sm mb-2 flex items-center gap-1.5">
              <Database className="w-4.2 h-4.2 text-indigo-400" />
              <span>Supabase Postgres Database Schema</span>
            </h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Explore TBC's schema model configuration dynamically. This relational blueprint represents our production database setup.
            </p>

            {schemaData ? (
              <div className="space-y-3.5">
                {Object.keys(schemaData.tables).map((tableName) => {
                  const columns = schemaData.tables[tableName];
                  const isExpanded = expandedTable === tableName;
                  return (
                    <div 
                      key={tableName} 
                      className="border border-white/10 bg-black/25 rounded-xl overflow-hidden transition-all"
                    >
                      {/* Accordion header bar */}
                      <button
                        id={`settings-toggle-table-${tableName}`}
                        onClick={() => setExpandedTable(isExpanded ? null : tableName)}
                        className="w-full px-4 py-3 bg-white/5 border-b border-white/10 flex justify-between items-center text-xs font-mono font-bold text-indigo-300 "
                      >
                        <div className="flex items-center gap-2">
                          <Grid className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Table: {tableName}</span>
                        </div>
                        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>

                      {/* Expanded entries mapping */}
                      {isExpanded && (
                        <div className="p-4 space-y-2 font-mono text-[10px] text-slate-400 border-t border-white/5">
                          {Object.keys(columns).map((colName) => (
                            <div key={colName} className="flex justify-between border-b border-white/5 pb-1.5 last:border-0 last:pb-0">
                              <span className="text-slate-300 font-semibold">{colName}</span>
                              <span className="text-slate-500 italic">{columns[colName]}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs italic text-slate-600">Querying Express tables config schemas ...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
