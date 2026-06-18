import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../data';

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function VideoModal({ project, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.button
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ delay: 0.3 }}
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full border border-white/20 hover:border-[#ff5a1f] hover:bg-[#ff5a1f] transition-colors flex items-center justify-center group"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.5" className="text-white" />
            </svg>
          </motion.button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className="w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden border border-white/10 shadow-2xl shadow-[#ff5a1f]/20">
              <iframe
                src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
              <div className="scanline absolute inset-0 pointer-events-none" />
            </div>
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs tracking-widest text-[#ff5a1f]">{project.category.toUpperCase()}</span>
                  <span className="w-1 h-1 bg-white/30 rounded-full" />
                  <span className="font-mono text-xs tracking-widest text-white/60">{project.year}</span>
                  <span className="w-1 h-1 bg-white/30 rounded-full" />
                  <span className="font-mono text-xs tracking-widest text-white/60">{project.duration}</span>
                </div>
                <h3 className="font-serif text-3xl md:text-5xl text-white">{project.title}</h3>
                <p className="text-white/50 mt-1 text-sm">Client · {project.client}</p>
              </div>
              <p className="max-w-md text-white/70 text-sm md:text-base leading-relaxed">{project.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
