import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SURYA_LETTERS = ['S', 'u', 'r', 'y', 'a'];
const LAB_LETTERS = ['L', 'a', 'b'];

export default function IntroLoader() {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1750);
    const doneTimer = setTimeout(() => setDone(true), 2350);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (done) return null;

  return (
    <motion.div
      className={`intro-splash saf-intro-3d${exiting ? ' exiting' : ''}`}
      aria-hidden="true"
      animate={exiting ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="intro-inner saf-intro-inner">
        <div className="saf-intro-3d-word" role="presentation">
          {SURYA_LETTERS.map((ch, idx) => (
            <motion.span
              key={`s-${idx}`}
              className="saf-3d-surya saf-intro-char"
              initial={{ opacity: 0, y: 34, rotateX: -70, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, rotateX: 8, scale: 1 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {ch}
            </motion.span>
          ))}

          <span className="saf-intro-gap">&nbsp;</span>

          {LAB_LETTERS.map((ch, idx) => (
            <motion.span
              key={`l-${idx}`}
              className="saf-3d-lab saf-intro-char"
              initial={{ opacity: 0, y: 34, rotateX: -70, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, rotateX: 8, scale: 1 }}
              transition={{
                duration: 0.45,
                delay: (SURYA_LETTERS.length + idx) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {ch}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="intro-line"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="intro-line-fill" />
        </motion.div>

        <motion.p
          className="intro-tagline"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
        >
          Precision Formulations • Under Surya Group
        </motion.p>

        <motion.div
          className="saf-intro-logo-badge"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.8 }}
        >
          <img src="/assets/logo.png" alt="Surya Labs" />
        </motion.div>
      </div>
    </motion.div>
  );
}
