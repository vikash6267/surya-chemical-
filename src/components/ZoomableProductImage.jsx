import { useEffect, useRef, useState } from 'react';

export default function ZoomableProductImage({
  src,
  alt,
  hasMultiple = false,
  onPrev,
  onNext,
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
    moved: false,
  });

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [src]);

  const clampPan = (x, y, z) => {
    const maxOffset = Math.max(0, (z - 1) * 190);
    return {
      x: Math.max(-maxOffset, Math.min(maxOffset, x)),
      y: Math.max(-maxOffset, Math.min(maxOffset, y)),
    };
  };

  const applyZoom = (nextZoom) => {
    const clamped = Math.max(1, Math.min(3.5, Number(nextZoom.toFixed(2))));
    setZoom(clamped);
    if (clamped <= 1) {
      setPan({ x: 0, y: 0 });
    } else {
      setPan((p) => clampPan(p.x, p.y, clamped));
    }
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    setIsDragging(true);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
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
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragRef.current.moved = true;
    }
    if (zoom > 1) {
      setPan(clampPan(dragRef.current.startPanX + dx, dragRef.current.startPanY + dy, zoom));
    }
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const moved = dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);

    // At 1x zoom, horizontal swipe switches between Front/Back photos
    if (zoom === 1 && hasMultiple && Math.abs(dx) > 45) {
      if (dx < 0) onNext?.();
      else onPrev?.();
      return;
    }

    // Tap/click toggles zoom
    if (!moved && !e.target.closest('button')) {
      applyZoom(zoom > 1 ? 1 : 2.2);
    }
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.35 : -0.35;
    applyZoom(zoom + delta);
  };

  return (
    <div
      className={`saf-zoom-stage${zoom > 1 ? ' is-zoomed' : ''}${isDragging ? ' is-dragging' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragRef.current.active = false;
        setIsDragging(false);
      }}
      onWheel={handleWheel}
    >
      {hasMultiple && zoom === 1 && (
        <button
          type="button"
          className="saf-gal-nav-btn saf-gal-nav-prev"
          onClick={onPrev}
          aria-label="Previous photo"
        >
          ‹
        </button>
      )}

      <div
        className="saf-zoom-inner"
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          transition: isDragging ? 'none' : 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
          cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
        }}
        title={zoom > 1 ? 'Drag to inspect • Click to reset' : 'Click or scroll to zoom'}
      >
        <img src={src} alt={alt} draggable={false} />
      </div>

      {hasMultiple && zoom === 1 && (
        <button
          type="button"
          className="saf-gal-nav-btn saf-gal-nav-next"
          onClick={onNext}
          aria-label="Next photo"
        >
          ›
        </button>
      )}
    </div>
  );
}
