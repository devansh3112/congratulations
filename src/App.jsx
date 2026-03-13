import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/*
  PHASES:
    'video1'   – Video 1 autoplaying (cricket cinematic)
    'congrats' – Video 1 ended; congratulations card overlay visible
    'video2'   – User clicked Continue; Video 2 playing (celebration)
    'done'     – Video 2 ended; Replay button visible
*/

export default function App() {
  const [phase, setPhase] = useState('video1');
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);

  // Autoplay Video 1 on mount
  useEffect(() => {
    const v = video1Ref.current;
    if (!v) return;
    v.play().catch(() => { });           // suppress autoplay-policy errors
  }, []);

  // When Video 1 ends → show the congratulations card
  const handleVideo1End = () => setPhase('congrats');

  // Continue button → play Video 2
  const handleContinue = () => {
    setPhase('video2');
    requestAnimationFrame(() => {
      video2Ref.current?.play().catch(() => { });
    });
  };

  // Video 2 ends → show Replay
  const handleVideo2End = () => setPhase('done');

  // Replay → restart from the beginning
  const handleReplay = () => {
    setPhase('video1');
    requestAnimationFrame(() => {
      const v = video1Ref.current;
      if (!v) return;
      v.currentTime = 0;
      v.play().catch(() => { });
    });
  };

  return (
    <div style={styles.root}>

      {/* ── VIDEO 1 ─────────────────────────────────────────────────────── */}
      <video
        ref={video1Ref}
        src="/video1.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleVideo1End}
        style={{
          ...styles.video,
          opacity: phase === 'video2' || phase === 'done' ? 0 : 1,
          // Keep video1 in DOM so the last frame shows behind the congrats card
        }}
      />

      {/* ── VIDEO 2 ─────────────────────────────────────────────────────── */}
      <video
        ref={video2Ref}
        src="/video2.mp4"
        muted
        playsInline
        onEnded={handleVideo2End}
        style={{
          ...styles.video,
          opacity: phase === 'video2' || phase === 'done' ? 1 : 0,
          pointerEvents: phase === 'video2' || phase === 'done' ? 'auto' : 'none',
        }}
      />

      {/* ── CONGRATULATIONS CARD ────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'congrats' && (
          <motion.div
            key="congrats"
            style={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <motion.div
              style={styles.card}
              initial={{ scale: 0.75, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275], delay: 0.1 }}
            >
              {/* Pulsing gold glow border */}
              <motion.div
                style={styles.cardGlow}
                animate={{ opacity: [0.45, 0.9, 0.45] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                style={{ fontSize: '3.2rem', lineHeight: 1 }}
              >
                🏆
              </motion.div>

              <h1 style={styles.cardTitle}>Congratulations<br />Champion!</h1>
              <p style={styles.cardSub}>Amazing win today! 🏏</p>
              <div style={{ fontSize: '1.4rem', letterSpacing: '0.55rem', margin: '0.35rem 0 1.4rem' }}>⭐⭐⭐</div>

              <motion.button
                style={styles.continueBtn}
                onClick={handleContinue}
                whileHover={{ scale: 1.06, boxShadow: '0 6px 32px rgba(255,160,0,0.65)' }}
                whileTap={{ scale: 0.95 }}
              >
                Continue →
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── REPLAY BUTTON ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'done' && (
          <motion.div
            key="replay"
            style={styles.replayWrap}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <motion.button
              style={styles.replayBtn}
              onClick={handleReplay}
              whileHover={{ scale: 1.08, boxShadow: '0 6px 36px rgba(255,215,0,0.55)' }}
              whileTap={{ scale: 0.92 }}
            >
              ↩ Play Again
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = {
  root: {
    position: 'fixed',
    inset: 0,
    background: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  // Full-screen video, letterboxed (object-fit: contain keeps aspect ratio)
  video: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',       // cinematic letterbox; swap to 'cover' if you prefer full-bleed
    background: '#000',
    transition: 'opacity 0.4s ease',
  },

  // Semi-transparent dark overlay behind the card
  overlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0,0,0,0.62)',
    zIndex: 50,
    backdropFilter: 'blur(3px)',
  },

  card: {
    position: 'relative',
    background: 'linear-gradient(145deg, #0f0c29dd, #302b63dd)',
    border: '2.5px solid #FFD700',
    borderRadius: 24,
    padding: '2.4rem 3rem',
    textAlign: 'center',
    maxWidth: 420,
    width: '88vw',
    boxShadow: '0 0 60px rgba(255,215,0,0.35), 0 24px 64px rgba(0,0,0,0.55)',
  },

  cardGlow: {
    position: 'absolute',
    inset: -4,
    borderRadius: 28,
    boxShadow: '0 0 40px rgba(255,215,0,0.7)',
    pointerEvents: 'none',
  },

  cardTitle: {
    fontFamily: "'Oswald', sans-serif",
    fontSize: 'clamp(1.7rem, 5vw, 2.6rem)',
    fontWeight: 700,
    color: '#FFD700',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    lineHeight: 1.1,
    margin: '0.6rem 0 0.4rem',
    textShadow: '0 0 22px rgba(255,215,0,0.8)',
  },

  cardSub: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 'clamp(0.95rem, 2.5vw, 1.25rem)',
    color: 'rgba(255,255,255,0.88)',
    margin: '0.2rem 0 0',
  },

  continueBtn: {
    display: 'inline-block',
    padding: '0.65rem 2.2rem',
    background: 'linear-gradient(135deg, #FFD700, #FFA500)',
    color: '#000',
    fontFamily: "'Oswald', sans-serif",
    fontSize: '1rem',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    border: 'none',
    borderRadius: 50,
    cursor: 'pointer',
    boxShadow: '0 4px 22px rgba(255,160,0,0.45)',
  },

  replayWrap: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: '8%',
    zIndex: 60,
    pointerEvents: 'none',
  },

  replayBtn: {
    pointerEvents: 'auto',
    padding: '0.6rem 2rem',
    background: 'rgba(255,215,0,0.12)',
    border: '2px solid rgba(255,215,0,0.6)',
    color: '#FFD700',
    fontFamily: "'Oswald', sans-serif",
    fontSize: '0.95rem',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    borderRadius: 50,
    backdropFilter: 'blur(8px)',
    cursor: 'pointer',
    boxShadow: '0 0 24px rgba(255,215,0,0.2)',
  },
};
