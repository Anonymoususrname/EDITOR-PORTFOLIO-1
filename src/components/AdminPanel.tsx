import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '../context/AdminContext';
import type { Project } from '../data';
import type { Plugin as PluginType } from '../data-plugins';

const PROJECT_CATEGORIES = ['Commercial', 'Music Video', 'Short Film', 'Documentary', 'Fashion'] as const;
const PLUGIN_CATEGORIES = ['Transitions', 'Color', 'Audio', 'Titles', 'Effects', 'AI'] as const;
const GRADIENTS = [
  'from-orange-500 via-red-500 to-pink-600',
  'from-purple-500 via-indigo-500 to-blue-600',
  'from-emerald-400 via-teal-500 to-cyan-600',
  'from-yellow-400 via-orange-500 to-red-500',
  'from-amber-600 via-orange-700 to-stone-800',
  'from-fuchsia-500 via-purple-600 to-indigo-700',
  'from-rose-500 via-pink-600 to-red-700',
  'from-sky-400 via-cyan-500 to-teal-600',
];
const ICONS = ['⚡', '🎨', '𝐀', '🎵', '🎞️', '✨', '🌀', '🔥', '💎', '🎬', '📽️', '🖌️'];

type Tab = 'login' | 'projects' | 'plugins';

export default function AdminPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { isAdmin, loginAdmin, logoutAdmin } = useAdmin();
  const [tab, setTab] = useState<Tab>(isAdmin ? 'projects' : 'login');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    if (loginAdmin(password)) { setTab('projects'); setPassword(''); }
    else setError('Wrong password.');
  };

  const handleLogout = () => { logoutAdmin(); setTab('login'); onClose(); };

  if (!open) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl overflow-y-auto">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-5xl bg-[#080808] border border-white/10 rounded-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/50">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#00ff41] flex items-center justify-center font-mono text-xs text-black font-bold">A</div>
            <div>
              <div className="font-mono text-xs tracking-widest text-[#00ff41]">ADMIN PANEL</div>
              <div className="font-mono text-[10px] tracking-widest text-white/30">MANAGE YOUR WEBSITE CONTENT</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <div className="flex gap-1 bg-black/60 border border-white/10 rounded-lg p-1">
                {(['projects', 'plugins'] as const).map((t) => (
                  <button key={t} onClick={() => setTab(t)}
                    className={`px-4 py-2 rounded-md font-mono text-[11px] tracking-widest transition-all ${
                      tab === t ? 'bg-[#ff5a1f] text-black' : 'text-white/50 hover:text-white'
                    }`}>{t.toUpperCase()}</button>
                ))}
              </div>
            )}
            {isAdmin && (
              <button onClick={handleLogout} className="text-[10px] font-mono tracking-widest text-white/30 hover:text-white transition-colors">LOGOUT</button>
            )}
            <button onClick={onClose} className="w-9 h-9 rounded-full border border-white/20 hover:border-white/60 transition-colors flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12"><path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5"/></svg>
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {tab === 'login' && (
            <div className="max-w-sm mx-auto py-12">
              <div className="font-mono text-[11px] tracking-[0.4em] text-[#ff5a1f] mb-4 text-center">— ADMIN ACCESS</div>
              <h3 className="font-serif text-3xl mb-2 text-center">Enter password</h3>
              <p className="text-white/50 text-sm mb-8 text-center">Only site admins can access this panel.</p>
              {error && <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">{error}</div>}
              <div className="space-y-4">
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#00ff41] outline-none transition-colors font-mono tracking-widest text-center"
                  placeholder="••••••••" />
                <button onClick={handleLogin}
                  className="w-full py-4 rounded-full bg-[#00ff41] text-black font-semibold hover:bg-white transition-colors">UNLOCK</button>
                <div className="text-center text-[10px] font-mono tracking-widest text-white/20">DEFAULT PASSWORD: naveen2026</div>
              </div>
            </div>
          )}
          {tab === 'projects' && <ProjectsManager />}
          {tab === 'plugins' && <PluginsManager />}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectsManager() {
  const { customProjects, addProject, updateProject, deleteProject } = useAdmin();
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<Project>({
    id: '', title: '', client: '', category: 'Commercial', year: '2026',
    duration: '0:30', poster: '/images/work-1.jpg', youtubeId: '', description: ''
  });

  const save = () => {
    if (!form.title || !form.youtubeId) return;
    if (editing) updateProject(editing.id, { ...form, poster: form.poster || '/images/work-1.jpg' });
    else addProject({ ...form, id: `p-admin-${Date.now()}`, poster: form.poster || '/images/work-1.jpg' });
    setEditing(null);
    setForm({ id: '', title: '', client: '', category: 'Commercial', year: '2026', duration: '0:30', poster: '/images/work-1.jpg', youtubeId: '', description: '' });
  };

  const edit = (p: Project) => { setEditing(p); setForm({ ...p }); };
  const cancel = () => { setEditing(null); setForm({ id: '', title: '', client: '', category: 'Commercial', year: '2026', duration: '0:30', poster: '/images/work-1.jpg', youtubeId: '', description: '' }); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="font-mono text-xs tracking-widest text-white/60">WORK VIDEOS ({customProjects.length})</div>
          <div className="font-mono text-[10px] tracking-widest text-white/30 mt-1">+ 6 defaults</div>
        </div>
        <span className="text-[10px] font-mono tracking-widest text-white/20">SAVED TO LOCAL STORAGE</span>
      </div>
      <div className="bg-black/40 border border-white/10 rounded-xl p-5 mb-8">
        <div className="font-mono text-[11px] tracking-widest text-[#ff5a1f] mb-4">{editing ? 'EDIT VIDEO' : 'ADD NEW VIDEO'}</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} placeholder="Title" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#ff5a1f] outline-none" />
          <input value={form.client} onChange={(e) => setForm({...form, client: e.target.value})} placeholder="Client" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#ff5a1f] outline-none" />
          <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value as any})}
            className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#ff5a1f] outline-none">
            {PROJECT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input value={form.year} onChange={(e) => setForm({...form, year: e.target.value})} placeholder="Year" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#ff5a1f] outline-none" />
          <input value={form.duration} onChange={(e) => setForm({...form, duration: e.target.value})} placeholder="Duration (e.g. 3:42)" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#ff5a1f] outline-none" />
          <input value={form.youtubeId} onChange={(e) => setForm({...form, youtubeId: e.target.value})} placeholder="YouTube Video ID" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#ff5a1f] outline-none" />
          <input value={form.poster} onChange={(e) => setForm({...form, poster: e.target.value})} placeholder="Poster URL (optional)" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#ff5a1f] outline-none md:col-span-2" />
          <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} placeholder="Description"
            className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#ff5a1f] outline-none md:col-span-3 resize-none h-20" />
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={save} className="px-6 py-2.5 rounded-full bg-[#ff5a1f] text-black font-semibold text-sm hover:bg-white transition-colors">{editing ? 'UPDATE' : 'ADD VIDEO'}</button>
          {editing && <button onClick={cancel} className="px-6 py-2.5 rounded-full border border-white/20 text-white/60 text-sm hover:border-white/60 transition-colors">CANCEL</button>}
        </div>
      </div>
      {customProjects.length === 0 ? (
        <div className="text-center py-12 text-white/30 font-mono text-sm">No custom videos added yet.</div>
      ) : (
        <div className="space-y-2">
          {customProjects.map((p) => (
            <div key={p.id} className="flex items-center gap-4 p-4 bg-black/40 border border-white/5 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-mono text-xs shrink-0">▶</div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{p.title}</div>
                <div className="font-mono text-[10px] tracking-widest text-white/40">{p.category} · {p.year} · {p.youtubeId}</div>
              </div>
              <button onClick={() => edit(p)} className="text-white/30 hover:text-white text-xs transition-colors">EDIT</button>
              <button onClick={() => deleteProject(p.id)} className="text-red-400/50 hover:text-red-400 text-xs transition-colors">DEL</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PluginsManager() {
  const { customPlugins, addPlugin, updatePlugin, deletePlugin } = useAdmin();
  const [editing, setEditing] = useState<PluginType | null>(null);
  const [form, setForm] = useState<PluginType>({
    id: '', name: '', tagline: '', description: '', price: 0, category: 'Transitions',
    compatibility: [], version: '1.0.0', lastUpdated: new Date().toISOString().slice(0, 10),
    downloads: 0, rating: 4.5, features: [], gradient: 'from-orange-500 via-red-500 to-pink-600', icon: '⚡', accent: '#ff5a1f', compareAt: undefined,
  });

  const save = () => {
    if (!form.name || !form.description) return;
    if (editing) updatePlugin(editing.id, form);
    else addPlugin({ ...form, id: `pl-admin-${Date.now()}` });
    setEditing(null);
    setForm({ id: '', name: '', tagline: '', description: '', price: 0, category: 'Transitions', compatibility: [], version: '1.0.0', lastUpdated: new Date().toISOString().slice(0, 10), downloads: 0, rating: 4.5, features: [], gradient: 'from-orange-500 via-red-500 to-pink-600', icon: '⚡', accent: '#ff5a1f', compareAt: undefined });
  };

  const edit = (p: PluginType) => { setEditing(p); setForm({ ...p }); };
  const cancel = () => { setEditing(null); setForm({ id: '', name: '', tagline: '', description: '', price: 0, category: 'Transitions', compatibility: [], version: '1.0.0', lastUpdated: new Date().toISOString().slice(0, 10), downloads: 0, rating: 4.5, features: [], gradient: 'from-orange-500 via-red-500 to-pink-600', icon: '⚡', accent: '#ff5a1f', compareAt: undefined }); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><div className="font-mono text-xs tracking-widest text-white/60">PLUGINS ({customPlugins.length})</div><div className="font-mono text-[10px] tracking-widest text-white/30 mt-1">+ 6 defaults</div></div>
        <span className="text-[10px] font-mono tracking-widest text-white/20">SAVED TO LOCAL STORAGE</span>
      </div>
      <div className="bg-black/40 border border-white/10 rounded-xl p-5 mb-8">
        <div className="font-mono text-[11px] tracking-widest text-[#00ff41] mb-4">{editing ? 'EDIT PLUGIN' : 'ADD NEW PLUGIN'}</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="Name" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <input value={form.tagline} onChange={(e) => setForm({...form, tagline: e.target.value})} placeholder="Tagline" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <select value={form.category} onChange={(e) => setForm({...form, category: e.target.value as any})}
            className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none">
            {PLUGIN_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} placeholder="Description"
            className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none md:col-span-2 resize-none h-20" />
          <input type="number" value={form.price} onChange={(e) => setForm({...form, price: Number(e.target.value)})} placeholder="Price ($)" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <input type="number" value={form.compareAt || ''} onChange={(e) => setForm({...form, compareAt: e.target.value ? Number(e.target.value) : undefined})} placeholder="Compare-at (optional)" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <input value={form.version} onChange={(e) => setForm({...form, version: e.target.value})} placeholder="Version" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <input value={form.lastUpdated} onChange={(e) => setForm({...form, lastUpdated: e.target.value})} placeholder="Date (e.g. 2026-03-15)" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <input type="number" value={form.downloads} onChange={(e) => setForm({...form, downloads: Number(e.target.value)})} placeholder="Downloads" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <input type="number" step="0.1" min="0" max="5" value={form.rating} onChange={(e) => setForm({...form, rating: Number(e.target.value)})} placeholder="Rating" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <select value={form.gradient} onChange={(e) => setForm({...form, gradient: e.target.value})}
            className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none">
            {GRADIENTS.map((g) => <option key={g} value={g}>{g.split(' ')[1]}</option>)}
          </select>
          <select value={form.icon} onChange={(e) => setForm({...form, icon: e.target.value})}
            className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none">
            {ICONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
          </select>
          <input value={form.accent} onChange={(e) => setForm({...form, accent: e.target.value})} placeholder="Accent hex (e.g. #ff5a1f)" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none" />
          <input value={form.compatibility.join(', ')} onChange={(e) => setForm({...form, compatibility: e.target.value.split(',').map(s => s.trim())})} placeholder="Compatibility (comma-separated)" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none md:col-span-2" />
          <input value={form.features.join(' | ')} onChange={(e) => setForm({...form, features: e.target.value.split('|').map(s => s.trim())})} placeholder="Features (separated by |)" className="bg-black/60 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:border-[#00ff41] outline-none md:col-span-3" />
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={save} className="px-6 py-2.5 rounded-full bg-[#00ff41] text-black font-semibold text-sm hover:bg-white transition-colors">{editing ? 'UPDATE' : 'ADD PLUGIN'}</button>
          {editing && <button onClick={cancel} className="px-6 py-2.5 rounded-full border border-white/20 text-white/60 text-sm hover:border-white/60 transition-colors">CANCEL</button>}
        </div>
      </div>
      {customPlugins.length === 0 ? (
        <div className="text-center py-12 text-white/30 font-mono text-sm">No custom plugins added yet.</div>
      ) : (
        <div className="space-y-2">
          {customPlugins.map((p) => (
            <div key={p.id} className="flex items-center gap-4 p-4 bg-black/40 border border-white/5 rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-lg shrink-0">{p.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{p.name}</div>
                <div className="font-mono text-[10px] tracking-widest text-white/40">${p.price} · {p.category} · v{p.version}</div>
              </div>
              <button onClick={() => edit(p)} className="text-white/30 hover:text-white text-xs transition-colors">EDIT</button>
              <button onClick={() => deletePlugin(p.id)} className="text-red-400/50 hover:text-red-400 text-xs transition-colors">DEL</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
