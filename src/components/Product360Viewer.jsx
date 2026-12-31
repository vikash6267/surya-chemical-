import { useEffect, useMemo, useRef, useState } from 'react';

export default function Product360Viewer({
  gallery = [],
  activeIndex = 0,
  onSelectIndex,
  name = '',
}) {
  const safeGallery = useMemo(
    () => (Array.isArray(gallery) ? gallery.filter((g) => g && g.src) : []),
    [gallery]
  );
  const count = safeGallery.length;
  const hasMultiple = count > 1;

  const [angle, setAngle] = useState(0);
  const [autoSpin, setAutoSpin] = useState(hasMultiple);
  const [isDragging, setIsDragging] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startAngle: 0,
    startPanX: 0,
    startPanY: 0,
    moved: false,
  });

  // Reset when product changes
  useEffect(() => {
    const targetAngle =
      count > 1 && activeIndex > 0 ? Math.round((activeIndex / count) * 360) : 0;
    setAngle(targetAngle);
    setAutoSpin(count > 1 && activeIndex === 0);
    setIsZoomed(false);
    setPan({ x: 0, y: 0 });
  }, [name, count]);

  // Sync external thumbnail/keyboard index changes
  useEffect(() => {
    if (count <= 1) return;
    const norm = ((Math.round(angle) % 360) + 360) % 360;
    const sector = 360 / count;
    const currentIdx = Math.floor(((norm + sector / 2) % 360) / sector);
    if (activeIndex !== currentIdx) {
      setAutoSpin(false);
      setIsZoomed(false);
      setPan({ x: 0, y: 0 });
      setAngle(Math.round(activeIndex * sector));
    }
  }, [activeIndex, count]);

  // Gentle 360 auto-spin
  useEffect(() => {
    if (!autoSpin || isZoomed || count <= 1) return undefined;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(48, now - last);
      last = now;
      setAngle((prev) => (prev + dt * 0.042) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpin, isZoomed, count]);

  const normAngle = ((Math.round(angle) % 360) + 360) % 360;

  const { activeIdx, visualRotateY } = useMemo(() => {
    if (count <= 1) {
      const tilted = normAngle > 180 ? normAngle - 360 : normAngle;
      return {
        activeIdx: 0,
        visualRotateY: Math.max(-28, Math.min(28, tilted * 0.35)),
      };
    }
    const sector = 360 / count;
    const idx = Math.floor(((normAngle + sector / 2) % 360) / sector);
    let rel = normAngle - idx * sector;
    if (rel > 180) rel -= 360;
    if (rel < -180) rel += 360;
    return { activeIdx: idx, visualRotateY: rel };
  }, [normAngle, count]);

  const activeItem = safeGallery[activeIdx] || safeGallery[0];

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    setAutoSpin(false);
    setIsDragging(true);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startAngle: angle,
      startPanX: pan.x,
      startPanY: pan.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    if (isZoomed) {
      setPan({
        x: Math.max(-180, Math.min(180, dragRef.current.startPanX + dx)),
        y: Math.max(-180, Math.min(180, dragRef.current.startPanY + dy)),
      });
    } else {
      setAngle(dragRef.current.startAngle + dx * 0.78);
    }
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (!isZoomed && onSelectIndex && activeIdx !== activeIndex) {
      onSelectIndex(activeIdx);
    }
  };

  const toggleZoom = () => {
    setAutoSpin(false);
    setIsZoomed((z) => {
      if (z) setPan({ x: 0, y: 0 });
      return !z;
    });
  };

  const jumpToView = (idx) => {
    if (count <= 0) return;
    const safeIdx = ((idx % count) + count) % count;
    setAutoSpin(false);
    setIsZoomed(false);
    setPan({ x: 0, y: 0 });
    const sector = 360 / Math.max(1, count);
    setAngle(Math.round(safeIdx * sector));
    onSelectIndex?.(safeIdx);
  };

  if (!activeItem) {
    return null;
  }

  const shadowScale = 0.72 + 0.28 * Math.abs(Math.cos((visualRotateY * Math.PI) / 180));

  return (
    <div
      className={`saf-360-stage${isDragging ? ' is-dragging' : ''}${isZoomed ? ' is-zoomed' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      title={isZoomed ? 'Drag to pan • Click Zoom to reset' : 'Drag or swipe left/right to rotate 360°'}
    >
      <div className="saf-360-top-bar">
        <span className="saf-360-badge">
          ↻ 360° • {activeItem.label || (activeIdx === 1 ? 'Back Label' : 'Front View')}
          {hasMultiple ? ` (${normAngle}°)` : ''}
        </span>
        <button
          type="button"
          className="saf-360-ctrl-btn"
          onClick={toggleZoom}
          aria-label={isZoomed ? 'Reset zoom' : 'Zoom in'}
        >
          {isZoomed ? '1× Reset' : '🔍 Zoom'}
        </button>
      </div>

      {hasMultiple && !isZoomed && (
        <button
          type="button"
          className="saf-gal-nav-btn saf-gal-nav-prev"
          onClick={() => jumpToView(activeIdx - 1)}
          aria-label="Previous view"
        >
          ‹
        </button>
      )}

      <div className="saf-360-canvas">
        <img
          src={activeItem.src}
          alt={`${name} — ${activeItem.label || 'Product View'}`}
          draggable={false}
          onClick={() => {
            if (!dragRef.current.moved) toggleZoom();
          }}
          style={{
            transform: isZoomed
              ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(1.85)`
              : `perspective(1100px) rotateY(${visualRotateY}deg)`,
            transition: isDragging
              ? 'none'
              : isZoomed
                ? 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 0.14s ease-out',
          }}
        />
        {!isZoomed && (
          <div
            className="saf-360-floor-shadow"
            style={{ transform: `scaleX(${shadowScale})` }}
            aria-hidden="true"
          />
        )}
      </div>

      {hasMultiple && !isZoomed && (
        <button
          type="button"
          className="saf-gal-nav-btn saf-gal-nav-next"
          onClick={() => jumpToView(activeIdx + 1)}
          aria-label="Next view"
        >
          ›
        </button>
      )}

      <div className="saf-360-bottom-bar">
        {hasMultiple ? (
          <>
            <button
              type="button"
              className={`saf-360-pill${autoSpin ? ' active' : ''}`}
              onClick={() => {
                setIsZoomed(false);
                setPan({ x: 0, y: 0 });
                setAutoSpin((s) => !s);
              }}
            >
              {autoSpin ? '⏸ Pause' : '↻ 360° Spin'}
            </button>
            <button
              type="button"
              className={`saf-360-pill${activeIdx === 0 && !autoSpin ? ' active' : ''}`}
              onClick={() => jumpToView(0)}
            >
              Front
            </button>
            <button
              type="button"
              className={`saf-360-pill${activeIdx === 1 && !autoSpin ? ' active' : ''}`}
              onClick={() => jumpToView(1)}
            >
              Back
            </button>
          </>
        ) : (
          <span className="saf-360-hint">Drag to tilt • Click to zoom</span>
        )}
      </div>
    </div>
  );
}
