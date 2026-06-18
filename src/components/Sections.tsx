import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { projects as defaultProjects, clients, stats, testimonials, type Project } from '../data';
import VideoModal from './VideoModal';
import {
  PluginStore,
  CartDrawer,
  CheckoutModal,
  CartButton,
  NotificationBell,
} from './Store';
import { useAdmin } from '../context/AdminContext';
import { img } from '../utils/img';
import { sendContactEmail } from '../utils/emailjs';
import AdminPanel from './AdminPanel';

// ─── Merge admin projects with defaults ───
function useAllProjects(): Project[] {
  const { customProjects } = useAdmin();
  return [...customProjects, ...defaultProjects];
}

// ——— NAVBAR ———
function Navbar({ onOpenCart }: { onOpenCart: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 bg-black/80 backdrop-blur-md border-b border-white/5' : 'py-5'
      }`}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} data-cursor="hover" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-full bg-[#ff5a1f] flex items-center justify-center font-mono text-black font-bold text-sm tracking-tight group-hover:glitch transition-all">FT</div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold tracking-tight">FSOCIETY TIMNELINE</div>
            <div className="text-[10px] font-mono tracking-widest text-white/40 -mt-0.5">VIDEO • MOTION • DESIGN</div>
          </div>
        </a>
        <div className="hidden lg:flex items-center gap-8 font-mono text-xs tracking-widest text-white/60">
          <a href="#work" onClick={(e) => handleScroll(e, 'work')} data-cursor="hover" className="hover:text-white transition-colors">WORK</a>
          <a href="#plugins" onClick={(e) => handleScroll(e, 'plugins')} data-cursor="hover" className="hover:text-white transition-colors">PLUGINS</a>
          <a href="#about" onClick={(e) => handleScroll(e, 'about')} data-cursor="hover" className="hover:text-white transition-colors">ABOUT</a>
          <a href="#contact" onClick={(e) => handleScroll(e, 'contact')} data-cursor="hover" className="hover:text-white transition-colors">CONTACT</a>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <NotificationBell />
          <CartButton onClick={onOpenCart} />
        </div>
      </div>
    </motion.nav>
  );
}

// ——— HERO ———
function Hero({ onWatchShowreel }: { onWatchShowreel: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0">
        <img src={img('/images/hero-bg.jpg')} alt="" className="w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        {/* Ambient floating blur orbs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 floating" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 floating-accent" />
      </motion.div>
      <div className="scanline absolute inset-0" />
      <motion.div style={{ y, opacity }} className="relative h-full flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }}
            className="font-mono text-[11px] tracking-[0.3em] text-white/50"><span className="text-[#ff5a1f]">◉</span> FSOCIETY / TIMNELINE 2026</motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }}
            className="font-mono text-[11px] tracking-[0.3em] text-white/50 hidden sm:block">VIDEO • MOTION • DESIGN</motion.div>
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff5a1f] mb-6">— FSOCIETY TIMNELINE</motion.div>
          <h1 className="font-serif text-[12vw] md:text-[10vw] lg:text-[8rem] leading-[0.85] tracking-tighter text-white">
            <motion.span initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 1, ease: [0.76,0,0.24,1] }} className="block font-sans font-extrabold uppercase">Fsociety</motion.span>
            <motion.span initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45, duration: 1, ease: [0.76,0,0.24,1] }} className="block italic text-gradient font-serif">Timneline.</motion.span>
            <motion.span initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 1, ease: [0.76,0,0.24,1] }} className="block text-2xl md:text-3xl lg:text-4xl font-mono tracking-[0.25em] text-white/50 mt-6 uppercase">Video Editor • Motion Designer</motion.span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
            className="mt-10 flex flex-wrap items-center gap-4">
            <p className="w-full max-w-lg text-white/60 text-base md:text-lg leading-relaxed mb-2">Independent video editor & motion designer crafting rhythm-driven commercial spots, high-energy music videos, and cinematic tools.</p>
            <button onClick={onWatchShowreel} data-cursor="hover"
              className="group flex items-center gap-3 px-8 py-4 bg-[#ff5a1f] text-black rounded-full font-semibold text-sm hover:bg-white transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="group-hover:scale-110 transition-transform">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>WATCH SHOWREEL</span>
            </button>
            <a href="#plugins" onClick={(e) => handleScroll(e, 'plugins')} data-cursor="hover"
              className="group flex items-center gap-3 px-8 py-4 border border-white/20 text-white/80 rounded-full font-medium text-sm hover:border-white hover:text-white transition-colors">
              <span>EXPLORE PLUGINS</span>
            </a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          className="flex items-center justify-between font-mono text-[11px] tracking-[0.3em] text-white/30">
          <span>SCROLL</span>
          <span className="flex items-center gap-2"><span className="w-8 h-px bg-white/30" />FSOCIETY TIMNELINE</span>
        </motion.div>
      </motion.div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-white/30 to-transparent" />
    </section>
  );
}

// ——— MARQUEE ———
function Marquee() {
  return (
    <section className="py-12 md:py-16 border-y border-white/5 bg-black overflow-hidden">
      <div className="mb-4 text-center"><span className="font-mono text-[10px] tracking-[0.4em] text-white/30">TRUSTED BY</span></div>
      <div className="flex overflow-hidden">
        <div className="marquee-track flex shrink-0 gap-16 px-8">
          {[...clients, ...clients].map((c, i) => (
            <span key={i} className="font-serif text-4xl md:text-5xl text-white/20 hover:text-white/40 transition-colors whitespace-nowrap italic">{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ——— WORK GRID ———
function WorkGrid({ onSelect }: { onSelect: (p: Project) => void }) {
  const [filter, setFilter] = useState<string>('All');
  const allProjects = useAllProjects();
  const categories = ['All', 'Commercial', 'Music Video', 'Short Film', 'Documentary', 'Fashion'];
  const filtered = filter === 'All' ? allProjects : allProjects.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative py-24 md:py-40 px-6 md:px-12 max-w-[1600px] mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
        <div>
          <motion.div whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: -20 }} viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.4em] text-[#ff5a1f] mb-4">— SHOWREEL / 01</motion.div>
          <motion.h2 whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} viewport={{ once: true }}
            className="font-serif text-5xl md:text-8xl leading-[0.9] tracking-tighter">Recent<br /><span className="italic text-gradient">frames.</span></motion.h2>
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
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.button layout key={p.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }} data-cursor="play" data-cursor-label="PLAY" onClick={() => onSelect(p)}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-black text-left noise-overlay">
              <img src={p.poster} alt={p.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
              <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                <span className="font-mono text-[10px] tracking-widest text-white/80 bg-black/40 backdrop-blur-sm px-2 py-1 rounded">{p.category.toUpperCase()}</span>
                <span className="font-mono text-[10px] tracking-widest text-white/80 bg-black/40 backdrop-blur-sm px-2 py-1 rounded">{p.duration}</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-20 h-20 rounded-full bg-[#ff5a1f] flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M8 5v14l11-7z" /></svg>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-[10px] tracking-widest text-[#ff5a1f]">{p.year}</span>
                  <span className="w-1 h-1 bg-white/40 rounded-full" />
                  <span className="font-mono text-[10px] tracking-widest text-white/60">{p.client}</span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-white leading-none mb-2 group-hover:text-[#ff5a1f] transition-colors">{p.title}</h3>
                <div className="overflow-hidden">
                  <p className="text-white/60 text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-500">{p.description}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

// ——— STATS ———
function Stats() {
  return (
    <section className="py-24 md:py-32 border-y border-white/5 bg-[#050505]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="font-serif text-6xl md:text-8xl text-gradient leading-none">{s.value}</div>
              <div className="mt-3 font-mono text-[11px] tracking-[0.3em] text-white/40">{s.label.toUpperCase()}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ——— ABOUT ———
function About() {
  return (
    <section id="about" className="relative py-24 md:py-40 px-6 md:px-12 max-w-[1600px] mx-auto">
      <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="md:col-span-5 relative">
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden noise-overlay">
            <img src={img('/images/editor.jpg')} alt="Naveen" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-[#ff5a1f] text-black p-6 rounded-lg max-w-[200px] hidden md:block">
            <div className="font-mono text-4xl italic leading-none">4.9</div>
            <div className="font-mono text-[10px] tracking-widest mt-1">AVG RATING</div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="md:col-span-7">
          <div className="font-mono text-[11px] tracking-[0.4em] text-[#ff5a1f] mb-6">— ABOUT / 02</div>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tighter mb-8">
            Crafting visual<br /><span className="italic text-gradient">stories</span>. Frame by<br />frame.
          </h2>
          <div className="space-y-5 text-white/60 text-base md:text-lg leading-relaxed max-w-xl">
            <p>Naveen is an independent video editor and motion designer. He works with directors, music artists, and global brands to create rhythm-driven, cinematic visual experiences.</p>
            <p>To speed up his post-production workflow, Naveen started building custom plugins, transitions, and film-grade LUTs. Today, those same tools are used by thousands of creative editors worldwide.</p>
            <p className="text-white">Designed for maximum impact and performance, every tool is a one-time purchase with lifetime updates.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 max-w-md">
            {[
              { k: 'Experience', v: '6+ Years' }, { k: 'Users', v: '12,000+' },
              { k: 'Location', v: 'Global / Remote' }, { k: 'Philosophy', v: 'No subscriptions' },
            ].map((item) => (
              <div key={item.k} className="border-l border-[#ff5a1f] pl-3">
                <div className="font-mono text-[10px] tracking-widest text-white/40">{item.k.toUpperCase()}</div>
                <div className="text-white mt-1">{item.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ——— TESTIMONIALS ———
function Testimonials() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative py-24 md:py-40 px-6 md:px-12 bg-[#050505] border-y border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="font-mono text-[11px] tracking-[0.4em] text-[#ff5a1f] mb-8 text-center">— FROM THE COMMUNITY / 03</div>
        <div className="relative min-h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }} className="text-center">
              <div className="font-serif text-6xl md:text-8xl text-[#ff5a1f] italic leading-none mb-4">"</div>
              <p className="font-serif italic text-2xl md:text-4xl lg:text-5xl leading-[1.2] text-white mb-10 max-w-4xl mx-auto">{testimonials[active].quote}</p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-px bg-white/20" />
                <div>
                  <div className="text-white font-medium">{testimonials[active].author}</div>
                  <div className="font-mono text-[11px] tracking-widest text-white/50 mt-1">{testimonials[active].role.toUpperCase()}</div>
                </div>
                <div className="w-10 h-px bg-white/20" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, i) => (
            <button key={i} data-cursor="hover" onClick={() => setActive(i)}
              className={`h-px transition-all ${i === active ? 'w-16 bg-[#ff5a1f]' : 'w-8 bg-white/20 hover:bg-white/40'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ——— CONTACT FORM ———
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true); setError('');
    try {
      const result = await sendContactEmail(form.name, form.email, form.subject, form.message);
      if (result) { setSent(true); setForm({ name: '', email: '', subject: '', message: '' }); }
      else setError('Failed to send. Try again later.');
    } catch { setError('Something went wrong. Please try again.'); }
    setSending(false);
  };

  return (
    <section id="contact" className="relative py-24 md:py-40 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#ff5a1f]/5 via-transparent to-transparent" />
      <div className="max-w-[1600px] mx-auto relative">
        <div className="font-mono text-[11px] tracking-[0.4em] text-[#ff5a1f] mb-6">— GET IN TOUCH / 04</div>
        <div className="grid md:grid-cols-12 gap-12 md:gap-20">
          <div className="md:col-span-5">
            <motion.h2 whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} viewport={{ once: true }}
              className="font-serif text-[12vw] md:text-[8vw] lg:text-[6rem] leading-[0.9] tracking-tighter mb-8">Let's build<br /><span className="italic text-gradient">something.</span></motion.h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8">Got a question? Need a custom plugin? Want to collab? Hit us up.</p>
            <div className="space-y-4">
              <div className="border-t border-white/10 pt-5">
                <div className="font-mono text-[10px] tracking-widest text-white/40 mb-1">EMAIL</div>
                <a href="mailto:hello@naveenportfolio.com" className="font-serif text-xl text-white hover:text-[#ff5a1f] transition-colors">hello@naveenportfolio.com</a>
              </div>
              <div className="border-t border-white/10 pt-5">
                <div className="font-mono text-[10px] tracking-widest text-white/40 mb-2">SOCIAL</div>
                <div className="flex flex-wrap gap-3">
                  {['YOUTUBE', 'INSTAGRAM', 'X', 'DISCORD'].map((s) => (
                    <a key={s} href="#" data-cursor="hover"
                      className="px-4 py-2 border border-white/20 rounded-full font-mono text-[11px] tracking-widest hover:bg-white hover:text-black transition-colors">{s}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-7">
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 border border-white/10 rounded-2xl bg-black/40">
                <div className="w-20 h-20 rounded-full bg-[#00ff41] flex items-center justify-center text-3xl mb-6">✓</div>
                <h3 className="font-serif text-3xl mb-3">Message sent ✦</h3>
                <p className="text-white/60 max-w-sm">We'll get back to you within 48 hours. Keep an eye on your inbox.</p>
                <button onClick={() => setSent(false)} className="mt-8 font-mono text-xs tracking-widest text-[#ff5a1f] hover:text-white transition-colors">SEND ANOTHER →</button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                {error && <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] tracking-widest text-white/40 mb-2">NAME</label>
                    <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#ff5a1f] outline-none transition-colors" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-widest text-white/40 mb-2">EMAIL</label>
                    <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#ff5a1f] outline-none transition-colors" placeholder="you@email.com" />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-widest text-white/40 mb-2">SUBJECT</label>
                  <input value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#ff5a1f] outline-none transition-colors" placeholder="What's this about?" />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-widest text-white/40 mb-2">MESSAGE</label>
                  <textarea required rows={5} value={form.message} onChange={(e) => setForm({...form, message: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#ff5a1f] outline-none transition-colors resize-none" placeholder="Tell us what you need…" />
                </div>
                <button type="submit" disabled={sending} data-cursor="hover"
                  className="px-8 py-4 rounded-full bg-[#ff5a1f] text-black font-semibold hover:bg-white transition-colors disabled:opacity-50">
                  {sending ? 'SENDING…' : 'SEND MESSAGE ✦'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ——— FOOTER ———
function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 md:px-12 bg-black">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-widest text-white/30">
        <div>© 2026 FSOCIETY TIMNELINE</div>
        <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#ff5a1f] animate-pulse" />DESIGNED FOR CREATORS</div>
        <div>MADE WITH PASSION</div>
      </div>
    </footer>
  );
}

// ——— MAIN ———
export default function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const { isAdmin } = useAdmin();
  const allProjects = useAllProjects();

  return (
    <div className="grain">
      <Navbar onOpenCart={() => setCartOpen(true)} />
      <Hero onWatchShowreel={() => {
        if (allProjects.length > 0) setSelected(allProjects[0]);
      }} />
      <Marquee />
      <WorkGrid onSelect={setSelected} />
      <PluginStore />
      <Stats />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      <VideoModal project={selected} onClose={() => setSelected(null)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
      {isAdmin && <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} />}
    </div>
  );
}
