import { useEffect, useMemo, useRef, useState } from 'react';

export default function Product360Viewer({ photo, backPhoto, name }) {
  const [autoSpin, setAutoSpin] = useState(true);
  const [angle, setAngle] = useState(0);
  const dragRef = useRef({ active: false, startX: 0, startAngle: 0 });

  useEffect(() => {
    setAngle(0);
    setAutoSpin(true);
  }, [photo, backPhoto]);

  useEffect(() => {
    if (!autoSpin) return undefined;
    const interval = setInterval(() => {
      setAngle((prev) => (prev + 2) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [autoSpin]);

  const normAngle = ((Math.round(angle) % 360) + 360) % 360;
  const showingBack = Boolean(backPhoto) && normAngle > 90 && normAngle < 270;
  const activeSrc = showingBack ? backPhoto : photo;

  // Keep text readable (never horizontally mirrored) when showing the back label
  const visualRotateY = useMemo(() => {
    if (!backPhoto) {
      return normAngle > 180 ? normAngle - 360 : normAngle;
    }
    if (normAngle > 90 && normAngle < 270) {
      return normAngle - 180;
    }
    return normAngle > 270 ? normAngle - 360 : normAngle;
  }, [normAngle, backPhoto]);

  const handlePointerDown = (e) => {
    setAutoSpin(false);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startAngle: angle,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    setAngle(dragRef.current.startAngle + dx * 0.85);
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const isDark =
    typeof document !== 'undefined' &&
    document.documentElement.getAttribute('data-theme') === 'dark';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', height: '100%' }}>
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          position: 'relative',
          flex: 1,
          minHeight: '320px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: isDark ? '#141a22' : '#ffffff',
          borderRadius: '14px',
          overflow: 'hidden',
          cursor: 'grab',
          userSelect: 'none',
          touchAction: 'pan-y',
        }}
        title="Drag left or right to rotate 360°"
      >
        <img
          src={activeSrc}
          alt={`${name} ${showingBack ? 'Back Label' : 'Front View'}`}
          draggable={false}
          style={{
            maxWidth: '100%',
            maxHeight: '420px',
            objectFit: 'contain',
            pointerEvents: 'none',
            mixBlendMode: isDark ? 'normal' : 'multiply',
            filter: isDark ? 'contrast(1.04) saturate(1.04)' : 'brightness(1.18) contrast(1.08)',
            WebkitMaskImage: 'radial-gradient(ellipse 66% 82% at 50% 50%, #000 44%, rgba(0, 0, 0, 0.55) 68%, transparent 94%)',
            maskImage: 'radial-gradient(ellipse 66% 82% at 50% 50%, #000 44%, rgba(0, 0, 0, 0.55) 68%, transparent 94%)',
            transform: `perspective(1000px) rotateY(${visualRotateY}deg)`,
            transition: dragRef.current.active ? 'none' : 'transform 0.06s linear',
          }}
        />
        <span
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: 'rgba(15, 23, 42, 0.78)',
            color: '#f8fafc',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            padding: '5px 10px',
            borderRadius: '999px',
          }}
        >
          ↻ 360° • {showingBack ? 'BACK LABEL' : 'FRONT'} ({normAngle}°)
        </span>
        <span
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(15, 23, 42, 0.65)',
            color: '#ffffff',
            fontSize: '0.7rem',
            padding: '4px 10px',
            borderRadius: '999px',
            whiteSpace: 'nowrap',
          }}
        >
          Drag left / right to rotate 360°
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`pill-btn pill-btn-sm ${autoSpin ? 'pill-btn-primary' : 'pill-btn-outline'}`}
          onClick={() => setAutoSpin((s) => !s)}
        >
          {autoSpin ? '⏸ Pause' : '↻ Auto-Spin'}
        </button>
        {backPhoto && (
          <>
            <button
              type="button"
              className={`pill-btn pill-btn-sm ${!showingBack ? 'pill-btn-primary' : 'pill-btn-outline'}`}
              onClick={() => {
                setAutoSpin(false);
                setAngle(0);
              }}
            >
              Front
            </button>
            <button
              type="button"
              className={`pill-btn pill-btn-sm ${showingBack ? 'pill-btn-primary' : 'pill-btn-outline'}`}
              onClick={() => {
                setAutoSpin(false);
                setAngle(180);
              }}
            >
              Back
            </button>
          </>
        )}
        <input
          type="range"
          min={0}
          max={359}
          value={normAngle}
          onChange={(e) => {
            setAutoSpin(false);
            setAngle(Number(e.target.value));
          }}
          aria-label="Rotate product 360 degrees"
          style={{ flex: 1, minWidth: '100px', accentColor: '#c5a47e', cursor: 'pointer' }}
        />
      </div>
    </div>
  );
}
