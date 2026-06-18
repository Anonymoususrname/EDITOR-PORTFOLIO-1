import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const [variant, setVariant] = useState<'default' | 'hover' | 'play'>('default');
  const [label, setLabel] = useState('');
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 25, stiffness: 300, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 300, mass: 0.4 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const el = target.closest('[data-cursor]') as HTMLElement | null;
      if (el) {
        const v = el.getAttribute('data-cursor') as 'hover' | 'play' | null;
        if (v === 'play') {
          setVariant('play');
          setLabel(el.getAttribute('data-cursor-label') || 'PLAY');
        } else {
          setVariant('hover');
          setLabel('');
        }
      } else {
        setVariant('default');
        setLabel('');
      }
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', handleOver);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [cursorX, cursorY]);

  // Hide on mobile
  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) {
    return null;
  }

  const size = variant === 'play' ? 120 : variant === 'hover' ? 48 : 12;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            width: size,
            height: size,
            backgroundColor: variant === 'play' ? '#ff5a1f' : '#f5f1e8',
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="rounded-full flex items-center justify-center"
        >
          {variant === 'play' && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-[11px] tracking-widest text-black font-bold"
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
