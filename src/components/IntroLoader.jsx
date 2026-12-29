import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SURYA_LETTERS = ['S', 'u', 'r', 'y', 'a'];
const LABS_LETTERS = ['L', 'a', 'b', 's'];

export default function IntroLoader() {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  const isDark = (() => {
    try {
      return (
        document.documentElement.getAttribute('data-theme') === 'dark' ||
        localStorage.getItem('surya_theme') === 'dark'
      );
    } catch {
      return false;
    }
  })();

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1150);
    const doneTimer = setTimeout(() => setDone(true), 1520);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (done) return null;

  return (
    <motion.div
      className={`saf-intro-exec${isDark ? ' saf-intro-dark' : ''}`}
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={exiting ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'opacity, transform' }}
    >
      <div className="saf-exec-center">
        <motion.div
          className="saf-exec-logo"
          initial={{ opacity: 0, scale: 0.94, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src="/assets/logo.png" alt="Surya Labs" />
        </motion.div>

        <div className="saf-exec-wordmark" role="presentation">
          <span className="saf-exec-surya" style={{ display: 'inline-flex' }}>
            {SURYA_LETTERS.map((ch, idx) => (
              <motion.span
                key={`s-${idx}`}
                style={{ display: 'inline-block' }}
                initial={{ opacity: 0, y: -70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 18,
                  delay: idx * 0.08,
                }}
              >
                {ch}
              </motion.span>
            ))}
          </span>

          <span className="saf-exec-lab" style={{ display: 'inline-flex' }}>
            {LABS_LETTERS.map((ch, idx) => (
              <motion.span
                key={`l-${idx}`}
                style={{ display: 'inline-block' }}
                initial={{ opacity: 0, y: -70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 18,
                  delay: (SURYA_LETTERS.length + idx) * 0.08,
                }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </div>

        <motion.div
          className="saf-exec-rule"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.p
          className="saf-exec-sub"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          PRECISION FORMULATIONS • EST. 1986
        </motion.p>
      </div>
    </motion.div>
  );
}
