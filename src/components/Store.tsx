import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { plugins as defaultPlugins, type Plugin } from '../data-plugins';
import { useStore } from '../context/StoreContext';
import { useAdmin } from '../context/AdminContext';

// ─── Merge admin plugins with defaults ───
function useAllPlugins(): Plugin[] {
  const { customPlugins } = useAdmin();
  return useMemo(() => {
    const adminIds = new Set(customPlugins.map((p) => p.id));
    const defaults = defaultPlugins.filter((p) => !adminIds.has(p.id));
    return [...customPlugins, ...defaults];
  }, [customPlugins]);
}

// ————————————————————————————————————————————————
// PLUGIN STORE
// ————————————————————————————————————————————————
export function PluginStore() {
  const [filter, setFilter] = useState<string>('All');
  const [selected, setSelected] = useState<Plugin | null>(null);
  const allPlugins = useAllPlugins();
  const categories = ['All', 'Transitions', 'Color', 'Audio', 'Titles', 'Effects', 'AI'];
  const filtered = useMemo(() => (filter === 'All' ? allPlugins : allPlugins.filter((p) => p.category === filter)), [filter, allPlugins]);

  return (
    <section id="plugins" className="relative py-24 md:py-40 px-6 md:px-12 max-w-[1600px] mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
        <div>
          <motion.div whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: -20 }} viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff5a1f] mb-4">— THE TOOLKIT</motion.div>
          <motion.h2 whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} viewport={{ once: true }}
            className="font-serif text-5xl md:text-8xl leading-[0.9] tracking-tighter">
            Plugins that<br /><span className="italic text-gradient">ship work.</span>
          </motion.h2>
          <p className="mt-6 max-w-xl text-white/60">One-time purchase, lifetime updates. No subscriptions, ever.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} data-cursor="hover" onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full border font-mono text-[11px] tracking-widest transition-all ${
                filter === c ? 'bg-[#ff5a1f] border-[#ff5a1f] text-black' : 'border-white/20 text-white/60 hover:border-white hover:text-white'
              }`}>{c.toUpperCase()}</button>
          ))}
        </div>
      </div>
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <PluginCard key={p.id} plugin={p} index={i} onClick={() => setSelected(p)} />
          ))}
        </AnimatePresence>
      </motion.div>
      <PluginModal plugin={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function PluginCard({ plugin, index, onClick }: { plugin: Plugin; index: number; onClick: () => void }) {
  const { purchases } = useStore();
  const owned = purchases.some((p) => p.pluginId === plugin.id);
  return (
    <motion.button layout initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }} data-cursor="hover" onClick={onClick}
      className="group relative text-left overflow-hidden rounded-2xl border border-white/5 bg-[#080808] hover:border-white/20 transition-colors p-6 md:p-8">
      <div className={`absolute -top-20 -right-20 w-60 h-60 rounded-full bg-gradient-to-br ${plugin.gradient} opacity-10 group-hover:opacity-25 blur-3xl transition-opacity duration-700`} />
      <div className="relative">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plugin.gradient} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
          style={{ boxShadow: `0 10px 40px ${plugin.accent}20` }}>{plugin.icon}</div>
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-[10px] tracking-widest text-white/40">{plugin.category.toUpperCase()}</span>
          {owned && <span className="font-mono text-[10px] tracking-widest text-green-400 bg-green-400/10 px-2 py-0.5 rounded">✓ OWNED</span>}
        </div>
        <h3 className="font-serif text-3xl mb-2 group-hover:text-[#ff5a1f] transition-colors">{plugin.name}</h3>
        <p className="text-white/50 text-sm mb-5 min-h-[36px]">{plugin.tagline}</p>
        <div className="flex items-center gap-4 text-[11px] font-mono tracking-widest text-white/40 mb-6">
          <span className="flex items-center gap-1"><span className="text-yellow-400">★</span> {plugin.rating.toFixed(1)}</span>
          <span>{plugin.downloads.toLocaleString()} downloads</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            {plugin.compareAt && <div className="font-mono text-xs text-white/20 line-through">${plugin.compareAt}</div>}
            <div className="font-serif text-3xl" style={{ color: plugin.accent }}>${plugin.price}</div>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-white/50 group-hover:text-[#ff5a1f] transition-colors">
            VIEW <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function PluginModal({ plugin, onClose }: { plugin: Plugin | null; onClose: () => void }) {
  const { cart, purchases, addToCart } = useStore();
  const inCart = plugin ? cart.some((c) => c.pluginId === plugin.id) : false;
  const owned = plugin ? purchases.some((p) => p.pluginId === plugin.id) : false;
  return (
    <AnimatePresence>
      {plugin && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl overflow-y-auto" onClick={onClose}>
          <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25 }} className="relative w-full max-w-4xl bg-[#080808] rounded-2xl border border-white/10 overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full border border-white/20 hover:border-[#ff5a1f] transition-colors flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5"/></svg>
            </button>
            <div className={`relative h-48 md:h-56 bg-gradient-to-br ${plugin.gradient} overflow-hidden`}>
              <div className="absolute inset-0 bg-black/40" />
              <div className="scanline absolute inset-0" />
              <div className="relative h-full flex items-end p-8">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center text-4xl mr-5">{plugin.icon}</div>
                <div>
                  <div className="font-mono text-[10px] tracking-widest text-white/70 mb-2">{plugin.category.toUpperCase()} · v{plugin.version}</div>
                  <h3 className="font-serif text-4xl md:text-5xl text-white leading-none">{plugin.name}</h3>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-10 grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <p className="font-serif italic text-2xl text-white/70 mb-5">{plugin.tagline}</p>
                <p className="text-white/60 leading-relaxed mb-8">{plugin.description}</p>
                <div className="mb-6">
                  <div className="font-mono text-[11px] tracking-widest text-white/40 mb-4">WHAT'S INSIDE</div>
                  <ul className="space-y-2">
                    {plugin.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-white/70"><span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: plugin.accent }} />{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-mono text-[11px] tracking-widest text-white/40 mb-3">COMPATIBILITY</div>
                  <div className="flex flex-wrap gap-2">
                    {plugin.compatibility.map((c) => (
                      <span key={c} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg font-mono text-[11px] text-white/70">{c}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="md:col-span-1">
                <div className="sticky top-8 bg-black/60 border border-white/10 rounded-xl p-6">
                  {plugin.compareAt && <div className="font-mono text-xs text-white/20 line-through mb-1">${plugin.compareAt}</div>}
                  <div className="flex items-baseline gap-2 mb-4">
                    <div className="font-serif text-5xl" style={{ color: plugin.accent }}>${plugin.price}</div>
                    <div className="font-mono text-xs text-white/40">USD</div>
                  </div>
                  {owned ? (
                    <div className="py-3 px-4 rounded-full bg-green-400/10 border border-green-400/30 text-green-400 font-mono text-xs tracking-widest text-center">✓ ALREADY PURCHASED</div>
                  ) : inCart ? (
                    <div className="py-3 px-4 rounded-full bg-white/10 border border-white/20 text-white font-mono text-xs tracking-widest text-center">✓ IN CART</div>
                  ) : (
                    <button data-cursor="hover" onClick={() => addToCart(plugin.id, plugin.name, plugin.price)}
                      className="w-full py-4 rounded-full bg-[#ff5a1f] text-black font-semibold text-sm hover:bg-white transition-colors">ADD TO CART</button>
                  )}
                  <div className="mt-6 space-y-3 text-xs font-mono tracking-widest text-white/40">
                    <div className="flex justify-between"><span>VERSION</span><span className="text-white/80">v{plugin.version}</span></div>
                    <div className="flex justify-between"><span>UPDATED</span><span className="text-white/80">{plugin.lastUpdated}</span></div>
                    <div className="flex justify-between"><span>LICENSE</span><span className="text-white/80">LIFETIME</span></div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3 text-[11px] text-white/40">
                    <span>🔒</span><span>Checkout · Email delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ————————————————————————————————————————————————
// CART DRAWER
// ————————————————————————————————————————————————
export function CartDrawer({ open, onClose, onCheckout }: { open: boolean; onClose: () => void; onCheckout: () => void }) {
  const { cart, removeFromCart } = useStore();
  const total = cart.reduce((s, i) => s + i.price, 0);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[180] bg-black/70 backdrop-blur-sm" />
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[181] w-full max-w-md bg-[#080808] border-l border-white/10 flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <div className="font-mono text-[10px] tracking-widest text-white/40">YOUR CART</div>
                <div className="font-serif text-2xl">{cart.length} {cart.length === 1 ? 'item' : 'items'}</div>
              </div>
              <button onClick={onClose} className="w-10 h-10 rounded-full border border-white/20 hover:border-white/60 transition-colors flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5"/></svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-white/40">
                  <div className="text-5xl mb-4 opacity-30">🛒</div>
                  <div className="font-serif text-xl mb-2">Empty cart</div>
                  <div className="text-sm">Add some plugins to get started.</div>
                </div>
              ) : (
                cart.map((i) => (
                  <motion.div key={i.pluginId} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                    className="flex gap-4 p-4 bg-black/40 border border-white/5 rounded-xl">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{i.name}</div>
                      <div className="font-serif text-lg text-[#ff5a1f]">${i.price}</div>
                    </div>
                    <button onClick={() => removeFromCart(i.pluginId)} className="text-white/30 hover:text-[#ff5a1f] transition-colors self-start">
                      <svg width="16" height="16" viewBox="0 0 16 16"><path d="M2 4h12M5 4V3a1 1 0 011-1h4a1 1 0 011 1v1M4 4l1 10a1 1 0 001 1h4a1 1 0 001-1l1-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    </button>
                  </motion.div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 space-y-4 bg-black/40">
                <div className="flex justify-between text-white pt-2 text-sm">
                  <span>TOTAL</span>
                  <span className="font-serif text-xl text-[#ff5a1f]">${total}</span>
                </div>
                <button data-cursor="hover" onClick={onCheckout}
                  className="w-full py-4 rounded-full bg-[#ff5a1f] text-black font-semibold hover:bg-white transition-colors">
                  PROCEED · ${total}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

// ————————————————————————————————————————————————
// CHECKOUT — EMAIL ONLY
// ————————————————————————————————————————————————
export function CheckoutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, completeCheckout } = useStore();
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const total = cart.reduce((s, i) => s + i.price, 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStep('processing');
    // In production: send actual email via EmailJS / Resend here
    setTimeout(() => {
      completeCheckout(cart, email);
      setStep('success');
    }, 1500);
  };

  const handleClose = () => { setStep('form'); setEmail(''); onClose(); };

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[190] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl overflow-y-auto">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-md bg-[#080808] rounded-2xl border border-white/10 overflow-hidden my-8">
            <button onClick={handleClose} className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/20 hover:border-white/60 transition-colors flex items-center justify-center z-10">
              <svg width="14" height="14" viewBox="0 0 14 14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5"/></svg>
            </button>

            {step === 'form' && (
              <div className="p-8">
                <div className="font-mono text-[11px] tracking-[0.4em] text-[#ff5a1f] mb-4">— CHECKOUT</div>
                <h3 className="font-serif text-3xl mb-2">Enter your email</h3>
                <p className="text-white/50 text-sm mb-6">We'll send the license keys and download links to this address.</p>
                <div className="bg-black/40 border border-white/10 rounded-xl p-4 mb-6">
                  {cart.map((i) => (
                    <div key={i.pluginId} className="flex justify-between text-sm mb-1">
                      <span className="text-white/70">{i.name}</span>
                      <span className="font-mono text-white/80">${i.price}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-3 mt-3 border-t border-white/10">
                    <span className="font-mono text-xs tracking-widest text-white/40">TOTAL</span>
                    <span className="font-serif text-xl text-[#ff5a1f]">${total}</span>
                  </div>
                </div>
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="block font-mono text-[10px] tracking-widest text-white/40 mb-2">EMAIL</label>
                    <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#ff5a1f] outline-none transition-colors"
                      placeholder="your@email.com" />
                  </div>
                  <button type="submit" data-cursor="hover"
                    className="w-full py-4 rounded-full bg-[#ff5a1f] text-black font-semibold hover:bg-white transition-colors">
                    SEND TO MY EMAIL
                  </button>
                </form>
                <div className="mt-6 text-center text-[10px] font-mono tracking-widest text-white/20">
                  🔒 YOUR DATA IS SAFE · WE ONLY USE IT FOR DELIVERY
                </div>
              </div>
            )}

            {step === 'processing' && (
              <div className="p-16 text-center">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 border-2 border-[#ff5a1f] border-t-transparent rounded-full mx-auto mb-6" />
                <div className="font-serif text-2xl mb-2">Processing…</div>
                <div className="text-white/50 text-sm">Preparing your license keys</div>
              </div>
            )}

            {step === 'success' && (
              <div className="p-8 md:p-12 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }}
                  className="w-20 h-20 rounded-full bg-[#00ff41] mx-auto mb-8 flex items-center justify-center text-3xl text-black font-bold">✓</motion.div>
                <h3 className="font-serif text-3xl mb-3">You're all set ✦</h3>
                <p className="text-white/60 text-sm mb-2">License keys sent to:</p>
                <p className="font-mono text-lg text-[#ff5a1f] mb-6">{email}</p>
                <p className="text-white/50 text-sm mb-6">Check your inbox (and spam folder).</p>
                <button onClick={handleClose} data-cursor="hover"
                  className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-[#ff5a1f] transition-colors">DONE</button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ————————————————————————————————————————————————
// NOTIFICATION BELL
// ————————————————————————————————————————————————
export function NotificationBell() {
  const { notifications, unreadCount, markNotificationRead, markAllRead } = useStore();
  const [open, setOpen] = useState(false);
  if (notifications.length === 0) return null;
  const fmt = (iso: string) => {
    const d = Date.now() - new Date(iso).getTime();
    const h = Math.floor(d / 3600000);
    if (h < 1) return 'just now';
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  };
  return (
    <div className="relative">
      <button data-cursor="hover" onClick={() => setOpen(!open)}
        className="relative w-10 h-10 rounded-full border border-white/20 hover:border-[#ff5a1f] hover:bg-[#ff5a1f]/10 transition-colors flex items-center justify-center">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.73 21a2 2 0 01-3.46 0" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {unreadCount > 0 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#ff5a1f] text-black text-[10px] font-bold flex items-center justify-center">{unreadCount}</motion.span>}
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="absolute top-full right-0 mt-3 w-[360px] bg-[#080808] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="font-mono text-[11px] tracking-widest text-white/60">NOTIFICATIONS</div>
                {unreadCount > 0 && <button onClick={markAllRead} className="font-mono text-[10px] tracking-widest text-[#ff5a1f]">MARK ALL READ</button>}
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((n) => (
                  <button key={n.id} onClick={() => markNotificationRead(n.id)}
                    className={`w-full text-left p-4 border-b border-white/5 hover:bg-white/5 transition-colors ${!n.read ? 'bg-[#ff5a1f]/5' : ''}`}>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: n.read ? 'transparent' : '#ff5a1f' }} />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm mb-1">{n.title}</div>
                        <div className="text-white/50 text-xs leading-relaxed mb-1.5 whitespace-pre-wrap">{n.message}</div>
                        <div className="font-mono text-[10px] tracking-widest text-white/30">{fmt(n.createdAt)}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ————————————————————————————————————————————————
// CART ICON BUTTON
// ————————————————————————————————————————————————
export function CartButton({ onClick }: { onClick: () => void }) {
  const { cart } = useStore();
  return (
    <button data-cursor="hover" onClick={onClick}
      className="relative w-10 h-10 rounded-full border border-white/20 hover:border-[#ff5a1f] hover:bg-[#ff5a1f]/10 transition-colors flex items-center justify-center">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 6h18M16 10a4 4 0 01-8 0" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {cart.length > 0 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
        className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#ff5a1f] text-black text-[10px] font-bold flex items-center justify-center">{cart.length}</motion.span>}
    </button>
  );
}
