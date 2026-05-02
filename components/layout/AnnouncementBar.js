'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, X, Sparkles, Tag } from 'lucide-react';
import { ANNOUNCEMENT_SLIDES } from '@/lib/data';

export default function AnnouncementBar() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [animDir, setAnimDir] = useState('next'); // 'next' | 'prev'
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);
  const timeoutRef = useRef(null);

  const clearTimers = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => go('next'), 5000);
  };

  const go = (dir) => {
    if (animating || ANNOUNCEMENT_SLIDES.length <= 1) return;

    setAnimating(true);
    setAnimDir(dir);

    const next =
      dir === 'next'
        ? (current + 1) % ANNOUNCEMENT_SLIDES.length
        : (current - 1 + ANNOUNCEMENT_SLIDES.length) % ANNOUNCEMENT_SLIDES.length;

    timeoutRef.current = setTimeout(() => {
      setCurrent(next);
      setAnimating(false);
    }, 420);

    startTimer();
  };

  useEffect(() => {
    startTimer();
    return () => clearTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  if (dismissed) return null;

  const slide = ANNOUNCEMENT_SLIDES[current];
  const isPremium = slide.type === 'premium';

  return (
    <div
      data-ann-bar
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 201,
        height: 48,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(113,107,201,0.15) 0%, rgba(139,65,111,0.12) 50%, rgba(113,107,201,0.15) 100%)',
          backdropFilter: 'blur(28px) saturate(200%)',
          WebkitBackdropFilter: 'blur(28px) saturate(200%)',
          borderBottom: '1px solid rgba(113,107,201,0.22)',
          boxShadow: '0 2px 20px rgba(0,0,0,0.25)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.04) 50%, transparent 65%)',
          backgroundSize: '200% 100%',
          animation: 'annSweep 4s infinite',
        }}
      />

      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          height: '100%',
          zIndex: 1,
        }}
      >
        <button
          type="button"
          onClick={() => go('prev')}
          style={{
            padding: '0 10px',
            color: 'rgba(255,255,255,0.4)',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
            transition: 'color 0.2s',
            background: 'transparent',
            border: 'none',
          }}
        >
          <ChevronLeft size={14} />
        </button>

        <div
          onClick={() => slide.productId && router.push(`/product/${slide.productId}`)}
          style={{
            flex: 1,
            overflow: 'hidden',
            position: 'relative',
            height: '100%',
            cursor: slide.productId ? 'pointer' : 'default',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              height: '100%',
              animation: animating
                ? `slideOut${animDir === 'next' ? 'Left' : 'Right'} 0.42s cubic-bezier(0.16,1,0.3,1) both`
                : `slideIn${animDir === 'next' ? 'Right' : 'Left'} 0.42s cubic-bezier(0.16,1,0.3,1) both`,
            }}
          >
            {slide.image && (
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: `1px solid ${slide.accent}40`,
                  boxShadow: `0 0 10px ${slide.accent}30`,
                }}
              >
                <img
                  src={slide.image}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            )}

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.4px',
                padding: '2px 8px',
                borderRadius: 999,
                background: `${slide.accent}22`,
                border: `1px solid ${slide.accent}40`,
                color: slide.accent,
                flexShrink: 0,
              }}
            >
              {isPremium ? <Sparkles size={9} /> : <Tag size={9} />}
              {slide.headline}
            </span>

            <span
              style={{
                fontSize: 12,
                color: 'rgba(255,255,255,0.82)',
                fontWeight: 500,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: 320,
              }}
            >
              {slide.sub}
            </span>

            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: 'white',
                background: `${slide.accent}30`,
                border: `1px solid ${slide.accent}50`,
                borderRadius: 999,
                padding: '1px 10px',
                flexShrink: 0,
              }}
            >
              {slide.price}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (slide.productId) router.push(`/product/${slide.productId}`);
              }}
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'white',
                background: `linear-gradient(135deg, ${slide.accent}, ${slide.accent}bb)`,
                border: 'none',
                borderRadius: 999,
                padding: '3px 12px',
                cursor: 'pointer',
                flexShrink: 0,
                boxShadow: `0 2px 10px ${slide.accent}50`,
              }}
            >
              {slide.cta} →
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 5,
            padding: '0 10px',
            flexShrink: 0,
            alignItems: 'center',
          }}
        >
          {ANNOUNCEMENT_SLIDES.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                if (animating) return;
                setAnimDir('next');
                setCurrent(i);
                startTimer();
              }}
              style={{
                width: i === current ? 18 : 5,
                height: 5,
                borderRadius: 999,
                background: i === current ? slide.accent : 'rgba(255,255,255,0.20)',
                border: 'none',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go('next')}
          style={{
            padding: '0 10px',
            color: 'rgba(255,255,255,0.4)',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
            background: 'transparent',
            border: 'none',
            borderLeft: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <ChevronRight size={14} />
        </button>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          style={{
            padding: '0 12px',
            color: 'rgba(255,255,255,0.25)',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
            background: 'transparent',
            border: 'none',
            borderLeft: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <X size={12} />
        </button>
      </div>
    </div>
  );
}