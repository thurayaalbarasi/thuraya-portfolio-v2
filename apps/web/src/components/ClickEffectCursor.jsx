'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './ClickEffectCursor.css';

/**
 * Cursor follower + click burst, in the portfolio palette (forest + plum).
 * Mount once in the layout: <ClickEffectCursor client:idle />
 * - Listens on the whole window, never blocks clicks (pointer-events: none)
 * - Hidden on touch devices and under prefers-reduced-motion
 * - Grows when over links and buttons
 */
const PARTICLES = 12;

export default function ClickEffectCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState(null);
  const [overLink, setOverLink] = useState(false);
  const [trail, setTrail] = useState([]);
  const [clicks, setClicks] = useState([]);
  const nextId = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener('change', update);
    calm.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const onMove = e => {
      setPos({ x: e.clientX, y: e.clientY });
      setOverLink(Boolean(e.target.closest?.('a, button, [role="button"], input, textarea, select, label')));
      const id = nextId.current++;
      setTrail(prev => [...prev.slice(-20), { x: e.clientX, y: e.clientY, id }]);
    };

    const onClick = e => {
      const click = { x: e.clientX, y: e.clientY, id: nextId.current++ };
      setClicks(prev => [...prev, click]);
      setTimeout(() => setClicks(prev => prev.filter(c => c.id !== click.id)), 1000);
    };

    const onLeave = () => setPos(null);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('click', onClick);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="click-cursor" aria-hidden="true">
      {/* Fading trail of small dots */}
      <AnimatePresence>
        {trail.map((point, index) => (
          <motion.div
            key={point.id}
            className="click-cursor__trail"
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 0, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ left: point.x, top: point.y }}
          >
            <span style={{ opacity: (index / trail.length) * 0.6 }} />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main follower */}
      {pos && (
        <motion.div
          className="click-cursor__dot"
          initial={false}
          animate={{ x: pos.x - 12, y: pos.y - 12, scale: overLink ? 1.6 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
        >
          <span className="click-cursor__core" />
          <span className="click-cursor__ping" />
        </motion.div>
      )}

      {/* Click: ripple + particle burst */}
      <AnimatePresence>
        {clicks.map(click => (
          <Fragment key={click.id}>
            <motion.div
              className="click-cursor__ripple"
              style={{ left: click.x, top: click.y }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 2.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
            {Array.from({ length: PARTICLES }, (_, i) => (
              <motion.div
                key={i}
                className="click-cursor__particle"
                style={{ left: click.x, top: click.y }}
                initial={{ scale: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  x: Math.cos((i * Math.PI) / 6) * 80,
                  y: Math.sin((i * Math.PI) / 6) * 80,
                  opacity: [1, 0]
                }}
                transition={{ duration: 0.6, ease: 'easeOut', times: [0, 0.2, 1] }}
              />
            ))}
          </Fragment>
        ))}
      </AnimatePresence>
    </div>
  );
}
