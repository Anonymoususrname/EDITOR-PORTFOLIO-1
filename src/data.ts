import { img } from './utils/img';

export type Project = {
  id: string;
  title: string;
  client: string;
  category: 'Commercial' | 'Music Video' | 'Short Film' | 'Documentary' | 'Fashion';
  year: string;
  duration: string;
  poster: string;
  youtubeId: string;
  description: string;
};

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'Neon Pulse',
    client: 'Sony Music',
    category: 'Music Video',
    year: '2025',
    duration: '3:42',
    poster: img('/images/work-1.jpg'),
    youtubeId: 'dQw4w9WgXcQ',
    description: 'A synthwave-infused visual odyssey exploring urban nightlife and kinetic choreography.',
  },
  {
    id: 'p2',
    title: 'Horizon GT-R',
    client: 'Nissan',
    category: 'Commercial',
    year: '2025',
    duration: '0:60',
    poster: img('/images/work-2.jpg'),
    youtubeId: 'jNQXAC9IVRw',
    description: 'Flagship launch campaign for the new GT-R. Shot across three continents in 14 days.',
  },
  {
    id: 'p3',
    title: 'Hands of Time',
    client: 'Netflix Docs',
    category: 'Documentary',
    year: '2024',
    duration: '48:00',
    poster: img('/images/work-3.jpg'),
    youtubeId: '9bZkp7q19f0',
    description: 'Feature-length documentary on master craftsmen preserving forgotten traditions.',
  },
  {
    id: 'p4',
    title: 'Crimson Drift',
    client: 'Vogue × Dior',
    category: 'Fashion',
    year: '2024',
    duration: '2:18',
    poster: img('/images/work-4.jpg'),
    youtubeId: 'kJQP7kiw5Fk',
    description: 'Couture fashion film for the Spring/Summer campaign, lensed in the Sahara.',
  },
  {
    id: 'p5',
    title: 'Gravity Feed',
    client: 'Red Bull',
    category: 'Short Film',
    year: '2024',
    duration: '6:22',
    poster: img('/images/work-5.jpg'),
    youtubeId: 'JGwWNGJdvx8',
    description: 'Action sports short following three skaters through an abandoned industrial park.',
  },
  {
    id: 'p6',
    title: 'The First Pour',
    client: 'Nespresso',
    category: 'Commercial',
    year: '2025',
    duration: '0:30',
    poster: img('/images/work-6.jpg'),
    youtubeId: 'RgKAFK5djSk',
    description: 'Sensory-driven brand spot celebrating the ritual of the morning coffee.',
  },
];

export const clients = [
  'NAVEEN', 'NEXUS', 'CYPHER', 'ECHO', 'VOID', 'GHOST', 'WRAITH',
  'SHADOW', 'NEON', 'PULSE', 'DRIFT', 'FUSE', 'SYNC', 'ZERO',
];

export const stats = [
  { value: '50+', label: 'Plugins Built' },
  { value: '12K', label: 'Downloads' },
  { value: '4.9', label: 'Avg Rating' },
  { value: '150+', label: 'Countries' },
];

export const testimonials = [
  {
    quote: 'Naveen\'s editing and custom plugins changed how I cut entirely. The transitions are buttery and the color packs are chef\'s kiss.',
    author: 'Riya Sharma',
    role: 'Freelance Editor, Mumbai',
  },
  {
    quote: 'Been using these tools for two years. Every update is free and every tool just works. No subscriptions, no bullshit.',
    author: 'Marcus Chen',
    role: 'YouTube Creator, 2.4M subs',
  },
  {
    quote: 'The LUT packs alone are worth it. Finally, film emulation that actually looks like film.',
    author: 'Priya Kapoor',
    role: 'Colorist, Dharma Productions',
  },
];
