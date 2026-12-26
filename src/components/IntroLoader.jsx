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
      className={`intro-splash saf-intro-3d saf-intro-wave-splash${exiting ? ' exiting' : ''}`}
      aria-hidden="true"
      animate={exiting ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Thin Golden Flowing Wave Lines Behind Intro Text */}
      <svg
        className="saf-navy-waves saf-intro-waves"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="safIntroWave1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(197, 164, 126, 0)" />
            <stop offset="30%" stopColor="rgba(197, 164, 126, 0.45)" />
            <stop offset="50%" stopColor="rgba(158, 125, 86, 0.72)" />
            <stop offset="70%" stopColor="rgba(197, 164, 126, 0.45)" />
            <stop offset="100%" stopColor="rgba(197, 164, 126, 0)" />
          </linearGradient>
        </defs>
        <path
          className="saf-wave-path saf-wave-a"
          d="M-60,158 C220,96 480,226 760,148 C1040,70 1260,202 1500,136"
          fill="none"
          stroke="url(#safIntroWave1)"
          strokeWidth="1.4"
        />
        <path
          className="saf-wave-path saf-wave-b"
          d="M-60,198 C260,256 540,118 820,188 C1100,258 1300,136 1500,182"
          fill="none"
          stroke="url(#safIntroWave1)"
          strokeWidth="1.1"
        />
      </svg>

      <div className="intro-inner saf-intro-inner" style={{ position: 'relative', zIndex: 2 }}>
        <div className="saf-intro-3d-word saf-intro-wave-word" role="presentation">
          {SURYA_LETTERS.map((ch, idx) => (
            <motion.span
              key={`s-${idx}`}
              className="saf-navy-surya saf-intro-char"
              initial={{ opacity: 0, y: -90 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 18,
                delay: idx * 0.09,
              }}
            >
              {ch}
            </motion.span>
          ))}

          <span className="saf-intro-gap">&nbsp;</span>

          {LAB_LETTERS.map((ch, idx) => (
            <motion.strong
              key={`l-${idx}`}
              className="saf-intro-lab saf-intro-char"
              initial={{ opacity: 0, y: -90 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 18,
                delay: (SURYA_LETTERS.length + idx) * 0.09,
              }}
            >
              {ch}
            </motion.strong>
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
