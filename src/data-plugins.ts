import type { Project } from './data';

export type { Project };

export type Plugin = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAt?: number;
  category: 'Transitions' | 'Color' | 'Audio' | 'Titles' | 'Effects' | 'AI';
  compatibility: string[];
  version: string;
  lastUpdated: string;
  downloads: number;
  rating: number;
  features: string[];
  gradient: string; // tailwind gradient classes
  icon: string; // emoji or SVG concept
  accent: string; // hex color
};

export const plugins: Plugin[] = [
  {
    id: 'plugin-01',
    name: 'Velocity Transitions',
    tagline: 'Cinematic motion in a single drag.',
    description:
      'Over 180 GPU-accelerated transitions crafted for music videos, commercials, and short films. Fully customizable speed, blur, and easing curves. Works natively in Premiere Pro, DaVinci Resolve, and Final Cut.',
    price: 79,
    compareAt: 129,
    category: 'Transitions',
    compatibility: ['Premiere Pro', 'DaVinci Resolve', 'Final Cut Pro'],
    version: '3.2.1',
    lastUpdated: '2026-02-14',
    downloads: 12840,
    rating: 4.9,
    features: [
      '180+ hand-crafted transitions',
      'GPU accelerated, 60fps on 4K',
      'Custom speed & easing curves',
      'Lifetime updates included',
    ],
    gradient: 'from-orange-500 via-red-500 to-pink-600',
    icon: '⚡',
    accent: '#ff5a1f',
  },
  {
    id: 'plugin-02',
    name: 'LumaForge Color Pack',
    tagline: 'Hollywood-grade LUTs for everyone.',
    description:
      'A curated library of 120 cinematic LUTs color-matched against reference films from Fincher, Villeneuve, and Wong Kar-wai. One-click apply, fully tweakable in Resolve.',
    price: 49,
    category: 'Color',
    compatibility: ['DaVinci Resolve', 'Premiere Pro'],
    version: '2.1.0',
    lastUpdated: '2026-01-30',
    downloads: 8420,
    rating: 4.8,
    features: [
      '120 cinematic LUTs',
      'Matched to reference films',
      'LOG & REC709 variants',
      'Free LUT drops quarterly',
    ],
    gradient: 'from-purple-500 via-indigo-500 to-blue-600',
    icon: '🎨',
    accent: '#8b5cf6',
  },
  {
    id: 'plugin-03',
    name: 'Kinetic Type Engine',
    tagline: 'Typography that moves like music.',
    description:
      '86 animated title presets with audio-reactive behaviors. Drag, drop, edit text — done. Perfect for music videos, intros, and social content.',
    price: 129,
    compareAt: 179,
    category: 'Titles',
    compatibility: ['After Effects', 'Premiere Pro'],
    version: '4.0.3',
    lastUpdated: '2026-03-02',
    downloads: 5120,
    rating: 5.0,
    features: [
      '86 audio-reactive presets',
      'Font-agnostic workflow',
      'Auto-syncs to beat detection',
      '4K/8K render ready',
    ],
    gradient: 'from-emerald-400 via-teal-500 to-cyan-600',
    icon: '𝐀',
    accent: '#10b981',
  },
  {
    id: 'plugin-04',
    name: 'AudioSync Pro',
    tagline: 'Sync multi-cam audio in seconds.',
    description:
      'Waveform-matching engine that syncs up to 32 camera angles from a single reference track. Handles drift, noise, and dropped frames automatically.',
    price: 39,
    category: 'Audio',
    compatibility: ['Premiere Pro', 'DaVinci Resolve', 'Final Cut Pro'],
    version: '1.4.0',
    lastUpdated: '2025-12-18',
    downloads: 19200,
    rating: 4.7,
    features: [
      'Up to 32 camera angles',
      'Drift compensation built-in',
      'Handles noisy reference audio',
      'Batch processing supported',
    ],
    gradient: 'from-yellow-400 via-orange-500 to-red-500',
    icon: '🎵',
    accent: '#f59e0b',
  },
  {
    id: 'plugin-05',
    name: 'FilmGrain Studio',
    tagline: 'Real celluloid. Real texture.',
    description:
      'Scanned from actual 16mm and 35mm film stocks. Per-frame grain simulation that reacts to luminance — not a lazy overlay.',
    price: 29,
    category: 'Effects',
    compatibility: ['DaVinci Resolve', 'Premiere Pro', 'After Effects'],
    version: '2.0.0',
    lastUpdated: '2026-02-28',
    downloads: 7640,
    rating: 4.9,
    features: [
      'Scanned 16mm + 35mm stocks',
      'Luminance-reactive grain',
      'Halation & gate weave',
      'Kodak, Fuji, Ilford profiles',
    ],
    gradient: 'from-amber-600 via-orange-700 to-stone-800',
    icon: '🎞️',
    accent: '#d97706',
  },
  {
    id: 'plugin-06',
    name: 'CutFlow AI',
    tagline: 'Your rough cut, done in 60 seconds.',
    description:
      'AI assistant that analyzes your footage, detects scene changes, speech, and emotion, then builds a rough cut timeline you can refine. Local-first, your footage never leaves your machine.',
    price: 199,
    compareAt: 249,
    category: 'AI',
    compatibility: ['Premiere Pro', 'DaVinci Resolve'],
    version: '1.0.2',
    lastUpdated: '2026-03-10',
    downloads: 2380,
    rating: 4.6,
    features: [
      'Local AI, footage stays private',
      'Scene + speech + emotion detection',
      'Auto rough cut in 60 seconds',
      'Works offline, no subscription',
    ],
    gradient: 'from-fuchsia-500 via-purple-600 to-indigo-700',
    icon: '✨',
    accent: '#d946ef',
  },
];

export const pluginsById: Record<string, Plugin> = Object.fromEntries(
  plugins.map((p) => [p.id, p])
);
