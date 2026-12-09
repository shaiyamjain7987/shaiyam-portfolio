import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverType, setHoverType] = useState('default');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 30, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 30, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      const ok = finePointer.matches && !reducedMotion.matches;
      setEnabled(ok);
      document.body.classList.toggle('has-custom-cursor', ok);
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    reducedMotion.addEventListener('change', updateEnabled);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      finePointer.removeEventListener('change', updateEnabled);
      reducedMotion.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('a, button, [role="tab"], input, select, textarea')) {
          setHoverType('interactive');
        } else if (target.closest('.glow-card')) {
          setHoverType('card');
        } else {
          setHoverType('default');
        }
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const ringScale = pressed
    ? 0.78
    : hoverType === 'interactive'
      ? 1.55
      : hoverType === 'card'
        ? 1.2
        : 1;

  const dotScale = pressed ? 1.4 : hoverType === 'interactive' ? 0.55 : 1;

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <motion.div
        className={`cursor-ring ${hoverType === 'interactive' ? 'is-interactive' : ''}`}
        style={{
          x: ringX,
          y: ringY,
          opacity: visible ? 1 : 0,
        }}
        animate={{ scale: ringScale }}
        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      />
      <motion.div
        className="cursor-dot"
        style={{
          x: mouseX,
          y: mouseY,
          opacity: visible ? 1 : 0,
        }}
        animate={{ scale: dotScale }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </div>
  );
}
