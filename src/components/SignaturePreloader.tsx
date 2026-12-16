import { useEffect, useRef, useState, type RefObject } from 'react';

type IntroPhase = 'waiting' | 'writing' | 'surge' | 'docking' | 'done';

interface SignaturePreloaderProps {
  signatureSrc: string;
  targetRef: RefObject<HTMLImageElement | null>;
  onPhaseChange: (active: boolean, phase: IntroPhase) => void;
}

interface DockMetrics {
  startWidth: number;
  startHeight: number;
  dx: number;
  dy: number;
  endScale: number;
}

const WRITE_DURATION_MS = 1650;
const SURGE_DURATION_MS = 260;
const DOCK_DURATION_MS = 780;

export function SignaturePreloader({
  signatureSrc,
  targetRef,
  onPhaseChange,
}: SignaturePreloaderProps) {
  const [phase, setPhase] = useState<IntroPhase>('waiting');
  const [imgReady, setImgReady] = useState(false);
  const [writeProgress, setWriteProgress] = useState(0);
  const [dockMetrics, setDockMetrics] = useState<DockMetrics | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onPhaseChange(phase !== 'done', phase);
  }, [phase, onPhaseChange]);

  // Preload SignatureLogo.png cleanly (with safety fallback timer)
  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('done');
      return;
    }

    const img = new Image();
    img.src = signatureSrc;

    const markReady = () => {
      if (!cancelled) setImgReady(true);
    };

    if (img.complete && img.naturalWidth > 0) {
      markReady();
    } else {
      img.onload = markReady;
      img.onerror = markReady;
    }

    const safety = window.setTimeout(markReady, 450);
    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, [signatureSrc]);

  // Measure target header logo geometry & run writing -> surge -> docking timeline
  useEffect(() => {
    if (!imgReady || phase === 'done') return;

    const measure = (): DockMetrics => {
      const targetEl = targetRef.current;
      const rect = targetEl?.getBoundingClientRect();
      const targetW = rect && rect.width > 20 ? rect.width : 190;
      const targetH = rect && rect.height > 15 ? rect.height : 56;
      const targetCenterX = rect ? rect.left + rect.width / 2 : 120;
      const targetCenterY = rect ? rect.top + rect.height / 2 : 46;

      const maxCenterW = Math.min(window.innerWidth * 0.82, 500);
      const scaleUp = Math.max(1.5, Math.min(2.55, maxCenterW / targetW));
      const startWidth = targetW * scaleUp;
      const startHeight = targetH * scaleUp;

      const startCenterX = window.innerWidth / 2;
      const startCenterY = window.innerHeight / 2;

      return {
        startWidth,
        startHeight,
        dx: targetCenterX - startCenterX,
        dy: targetCenterY - startCenterY,
        endScale: 1 / scaleUp,
      };
    };

    setDockMetrics(measure());
    setPhase('writing');

    let rafId = 0;
    let surgeTimer = 0;
    let dockTimer = 0;
    let doneTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / WRITE_DURATION_MS);
      // Smooth calligraphic acceleration with subtle mid-stroke cadence
      const eased =
        t < 0.5
          ? 2 * t * t * (0.94 + 0.06 * Math.sin(t * Math.PI * 3))
          : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const pct = Math.min(108, Math.max(0, eased * 108));
      setWriteProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setWriteProgress(108);
        setPhase('surge');
        surgeTimer = window.setTimeout(() => {
          setDockMetrics(measure());
          setPhase('docking');
          doneTimer = window.setTimeout(() => {
            setPhase('done');
          }, DOCK_DURATION_MS);
        }, SURGE_DURATION_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(surgeTimer);
      window.clearTimeout(dockTimer);
      window.clearTimeout(doneTimer);
    };
  }, [imgReady, targetRef]);

  // Allow Escape to skip intro immediately
  useEffect(() => {
    if (phase === 'done') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhase('done');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  if (phase === 'done') return null;

  const isDocking = phase === 'docking';
  const isSurge = phase === 'surge';
  const nibLeft = Math.min(93, Math.max(8, writeProgress - 3));

  const stageStyle = dockMetrics
    ? ({
        width: `${dockMetrics.startWidth}px`,
        height: `${dockMetrics.startHeight}px`,
        transform: isDocking
          ? `translate3d(calc(-50% + ${dockMetrics.dx}px), calc(-50% + ${dockMetrics.dy}px), 0) scale(${dockMetrics.endScale})`
          : 'translate3d(-50%, -50%, 0) scale(1)',
        '--write-p': `${writeProgress}%`,
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      className={`intro-preloader phase-${phase}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Sumit Upadhyay portfolio"
    >
      {/* Translucent glitching scrim letting the background website flicker through */}
      <div className="intro-scrim" aria-hidden="true" />
      <div className="intro-glitch-slices" aria-hidden="true">
        <span className="glitch-bar bar-1" />
        <span className="glitch-bar bar-2" />
        <span className="glitch-bar bar-3" />
        <span className="glitch-bar bar-4" />
      </div>

      {/* Centered writing SignatureLogo.png that docks into the navbar logo slot */}
      <div ref={stageRef} className="intro-signature-stage" style={stageStyle}>
        <div className={`intro-signature-mask ${isDocking || isSurge ? 'is-complete' : ''}`}>
          <img
            src={signatureSrc}
            alt="Sumit Upadhyay signature"
            className="intro-signature-img"
          />
        </div>

        {phase === 'writing' && writeProgress > 2 && writeProgress < 101 && (
          <span
            className="intro-pen-nib"
            style={{ left: `${nibLeft}%` }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Minimal CLI telemetry subtitle */}
      <div className={`intro-telemetry ${isDocking ? 'is-fading' : ''}`}>
        <span className="intro-dot" aria-hidden="true" />
        <span>
          {phase === 'writing'
            ? 'BOOT // INSCRIBING SUMIT_UPADHYAY.SIG'
            : isSurge
              ? 'SIGNAL LOCKED // STABILIZING VIEWPORT'
              : 'DOCKING // HEADER_NODE'}
        </span>
      </div>

      <button
        type="button"
        className="intro-skip-btn"
        onClick={() => setPhase('done')}
      >
        Skip [ESC]
      </button>
    </div>
  );
}
