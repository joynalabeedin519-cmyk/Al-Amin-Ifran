import { useEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import JsBarcode from 'jsbarcode';
import { PROFILE } from '../data/profile';

interface PhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  omega: number;
  compact: boolean;
  desktopFree: boolean;
  dragging: boolean;
  dragOffsetX: number;
  dragOffsetY: number;
  lastPointerX: number;
  lastPointerY: number;
  lastMoveTime: number;
  time: number;
}

const DESKTOP_CARD = { width: 280, height: 432, restLength: 86 };
const MOBILE_CARD = { width: 238, height: 372, restLength: 50 };

export default function HangingIdCard() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardWrapperRef = useRef<HTMLDivElement>(null);
  const strapBodyRef = useRef<SVGPathElement>(null);
  const strapWeaveRef = useRef<SVGPathElement>(null);
  const strapEdgeLeftRef = useRef<SVGPathElement>(null);
  const strapEdgeRightRef = useRef<SVGPathElement>(null);
  const strapShadowRef = useRef<SVGPathElement>(null);
  const strapHighlightRef = useRef<SVGPathElement>(null);
  const sheenFrontRef = useRef<HTMLDivElement>(null);
  const sheenBackRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef({ x: 190, y: 0, restLength: DESKTOP_CARD.restLength });

  const barcodeRef = useRef<SVGSVGElement>(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  // Render real standards-compliant vertical-stripe Code 128 barcode -> Facebook URL (transparent background, no white box)
  useEffect(() => {
    if (!barcodeRef.current) return;
    try {
      JsBarcode(barcodeRef.current, PROFILE.social.facebook, {
        format: 'CODE128',
        displayValue: false,
        background: 'transparent',
        lineColor: 'rgba(245, 244, 240, 0.84)',
        margin: 0,
        width: 1,
        height: 44,
      });
    } catch {
      // Keep rendering safely if JsBarcode throws
    }
  }, [isCompact]);

  const physicsRef = useRef<PhysicsState>({
    x: 190 + 28,
    y: 92,
    vx: 42,
    vy: 0,
    angle: -0.09,
    omega: 0.25,
    compact: typeof window !== 'undefined' ? window.innerWidth < 640 : false,
    desktopFree: typeof window !== 'undefined' ? window.innerWidth >= 768 : false,
    dragging: false,
    dragOffsetX: 0,
    dragOffsetY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    lastMoveTime: 0,
    time: 0,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateAnchor = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const w = stage.clientWidth;
      const compact = window.innerWidth < 640;
      const desktopFree = window.innerWidth >= 768;
      const spec = compact ? MOBILE_CARD : DESKTOP_CARD;
      anchorRef.current = { x: w / 2, y: 0, restLength: spec.restLength };
      setIsCompact(compact);

      const p = physicsRef.current;
      p.compact = compact;
      p.desktopFree = desktopFree;
      if (!p.dragging && !desktopFree && Math.abs(p.x - w / 2) > w * 0.65) {
        p.x = w / 2;
        p.y = spec.restLength;
        p.vx = 0;
        p.vy = 0;
      }
    };

    updateAnchor();
    const p = physicsRef.current;
    p.x = anchorRef.current.x + (prefersReduced ? 0 : p.compact ? 18 : 26);
    p.y = anchorRef.current.y + anchorRef.current.restLength;
    p.angle = prefersReduced ? 0 : -0.08;

    window.addEventListener('resize', updateAnchor);

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.032);
      lastTs = now;

      const s = physicsRef.current;
      const spec = s.compact ? MOBILE_CARD : DESKTOP_CARD;
      const { x: ax, y: ay, restLength } = anchorRef.current;
      s.time += dt;

      if (!s.dragging) {
        const dx = s.x - ax;
        const dy = s.y - ay;
        const dist = Math.hypot(dx, dy) || 0.001;

        const gravity = 1480;
        let fx = 0;
        let fy = gravity;

        const nx = dx / dist;
        const ny = dy / dist;
        const stretch = dist - restLength;

        if (stretch > 0) {
          const k = 36;
          const relVel = s.vx * nx + s.vy * ny;
          const c = 7.2;
          // Softly cap elastic return force for long stretches on both desktop & mobile
          const cap = s.desktopFree ? 220 : 145;
          const effStretch = Math.min(stretch, cap) + Math.max(0, stretch - cap) * 0.16;
          const tension = k * effStretch + c * relVel;
          fx -= tension * nx;
          fy -= tension * ny;
        } else {
          const kSoft = 11;
          fx -= kSoft * stretch * nx;
          fy -= kSoft * stretch * ny;
        }

        // Continuous organic breeze sway so the card is always gently moving
        if (!prefersReduced) {
          fx += Math.sin(s.time * 1.55) * 96 + Math.cos(s.time * 0.72) * 34;
          fy += Math.sin(s.time * 1.15) * 14;
        }

        s.vx += fx * dt;
        s.vy += fy * dt;

        const damp = prefersReduced ? 0.84 : Math.pow(0.28, dt);
        s.vx *= damp;
        s.vy *= damp;

        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const stage = stageRef.current;
        if (stage) {
          const rect = stage.getBoundingClientRect();
          if (s.desktopFree) {
            const padX = spec.width * 0.35;
            const minX = -rect.left + padX;
            const maxX = window.innerWidth - rect.left - padX;
            if (s.x < minX) {
              s.x = minX;
              s.vx *= -0.45;
            } else if (s.x > maxX) {
              s.x = maxX;
              s.vx *= -0.45;
            }
            const maxY = Math.max(
              ay + restLength + 240,
              window.innerHeight - rect.top - spec.height * 0.3
            );
            if (s.y > maxY) {
              s.y = maxY;
              s.vy *= -0.35;
            }
            const minY = 20;
            if (s.y < minY) {
              s.y = minY;
              s.vy *= -0.35;
            }
          } else {
            // Mobile: keep the full card inside visible screen edges with generous downward swing
            const halfW = spec.width / 2;
            const edgePad = 8;
            const minX =
              window.innerWidth >= spec.width + edgePad * 2
                ? -rect.left + halfW + edgePad
                : ax - 24;
            const maxX =
              window.innerWidth >= spec.width + edgePad * 2
                ? window.innerWidth - rect.left - halfW - edgePad
                : ax + 24;
            if (s.x < minX) {
              s.x = minX;
              s.vx *= -0.45;
            } else if (s.x > maxX) {
              s.x = maxX;
              s.vx *= -0.45;
            }

            const maxY = Math.max(
              ay + restLength + 200,
              window.innerHeight - rect.top - spec.height - 16
            );
            if (s.y > maxY) {
              s.y = maxY;
              s.vy *= -0.35;
            }
            const minY = 18;
            if (s.y < minY) {
              s.y = minY;
              s.vy *= -0.35;
            }
          }
        }

        const strapAngle = Math.atan2(s.x - ax, Math.max(20, s.y - ay));
        const idleTilt = prefersReduced ? 0 : Math.sin(s.time * 1.55 + 0.5) * 0.032;
        const targetAngle =
          strapAngle * 0.78 +
          idleTilt +
          Math.max(-0.42, Math.min(0.42, s.vx * 0.00054));
        const alpha = (targetAngle - s.angle) * 30 - s.omega * 4.8;
        s.omega += alpha * dt;
        s.angle += s.omega * dt;
      }

      // Update hanging card with crisp native dimensions
      const cardEl = cardWrapperRef.current;
      if (cardEl) {
        const tx = Math.round(s.x - spec.width / 2);
        const ty = Math.round(s.y);
        const deg = Number(((s.angle * 180) / Math.PI).toFixed(2));
        cardEl.style.transform = `translate(${tx}px, ${ty}px) rotate(${deg}deg)`;
      }

      // Smooth dynamic light reflection gliding with the continuous sway
      const sheenShift = prefersReduced
        ? -8
        : Math.max(-62, Math.min(62, s.angle * 110 + Math.sin(s.time * 1.25) * 26));
      const sheenTransform = `translateX(${sheenShift.toFixed(1)}%)`;
      if (sheenFrontRef.current) {
        sheenFrontRef.current.style.transform = sheenTransform;
      }
      if (sheenBackRef.current) {
        sheenBackRef.current.style.transform = sheenTransform;
      }

      // Realistic single vertical woven nylon lanyard strap tapering slightly into the swivel clasp
      const endX = s.x;
      const endY = s.y - 11; // Meets the metal D-ring loop above the swivel clasp
      const dx = endX - ax;
      const dy = Math.max(18, endY - ay);
      const halfTop = s.compact ? 9.5 : 11.5;
      const halfBot = s.compact ? 7.5 : 9;

      // Subtle natural bow along the flexible fabric curve
      const bow = dx * 0.06 + s.vx * 0.011;
      const c1x = ax + dx * 0.25 - bow * 0.5;
      const c1y = ay + dy * 0.32;
      const c2x = ax + dx * 0.72 + bow * 0.6;
      const c2y = ay + dy * 0.68;

      const strapPolygon = [
        `M ${ax - halfTop} ${ay}`,
        `C ${c1x - halfTop * 0.92} ${c1y} ${c2x - halfBot * 1.04} ${c2y} ${endX - halfBot} ${endY}`,
        `L ${endX + halfBot} ${endY}`,
        `C ${c2x + halfBot * 1.04} ${c2y} ${c1x + halfTop * 0.92} ${c1y} ${ax + halfTop} ${ay}`,
        'Z',
      ].join(' ');

      const edgeLeft = `M ${ax - halfTop + 0.7} ${ay} C ${c1x - halfTop * 0.92 + 0.7} ${c1y} ${c2x - halfBot * 1.04 + 0.7} ${c2y} ${endX - halfBot + 0.7} ${endY}`;
      const edgeRight = `M ${ax + halfTop - 0.7} ${ay} C ${c1x + halfTop * 0.92 - 0.7} ${c1y} ${c2x + halfBot * 1.04 - 0.7} ${c2y} ${endX + halfBot - 0.7} ${endY}`;
      const centerSheen = `M ${ax} ${ay} C ${c1x} ${c1y} ${c2x} ${c2y} ${endX} ${endY}`;
      const shadowPath = `M ${ax + 8} ${ay} C ${c1x + 9} ${c1y} ${c2x + 10} ${c2y} ${endX + 9} ${endY}`;

      if (strapBodyRef.current) strapBodyRef.current.setAttribute('d', strapPolygon);
      if (strapWeaveRef.current) strapWeaveRef.current.setAttribute('d', strapPolygon);
      if (strapEdgeLeftRef.current) strapEdgeLeftRef.current.setAttribute('d', edgeLeft);
      if (strapEdgeRightRef.current) strapEdgeRightRef.current.setAttribute('d', edgeRight);
      if (strapHighlightRef.current) strapHighlightRef.current.setAttribute('d', centerSheen);
      if (strapShadowRef.current) strapShadowRef.current.setAttribute('d', shadowPath);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateAnchor);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const s = physicsRef.current;
    s.dragging = true;
    s.dragOffsetX = px - s.x;
    s.dragOffsetY = py - s.y;
    s.lastPointerX = px;
    s.lastPointerY = py;
    s.lastMoveTime = performance.now();

    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = physicsRef.current;
    if (!s.dragging) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max((now - s.lastMoveTime) / 1000, 0.008);

    const nextX = px - s.dragOffsetX;
    const nextY = py - s.dragOffsetY;

    const instVx = (px - s.lastPointerX) / dt;
    const instVy = (py - s.lastPointerY) / dt;
    s.vx = s.vx * 0.4 + instVx * 0.6;
    s.vy = s.vy * 0.4 + instVy * 0.6;

    const { x: ax, y: ay } = anchorRef.current;
    const spec = s.compact ? MOBILE_CARD : DESKTOP_CARD;
    if (s.desktopFree) {
      // Allow dragging freely across the entire visible desktop viewport
      const padX = DESKTOP_CARD.width * 0.25;
      const minX = -rect.left + padX;
      const maxX = window.innerWidth - rect.left - padX;
      const minY = Math.max(20, -rect.top + 72);
      const maxY = Math.max(
        ay + DESKTOP_CARD.restLength + 240,
        window.innerHeight - rect.top - DESKTOP_CARD.height * 0.22
      );
      s.x = Math.max(minX, Math.min(maxX, nextX));
      s.y = Math.max(minY, Math.min(maxY, nextY));
    } else {
      // Mobile: keep the entire card visibly inside the phone screen edges and allow full downward drag
      const halfW = spec.width / 2;
      const edgePad = 8;
      const minX =
        window.innerWidth >= spec.width + edgePad * 2
          ? -rect.left + halfW + edgePad
          : ax - 24;
      const maxX =
        window.innerWidth >= spec.width + edgePad * 2
          ? window.innerWidth - rect.left - halfW - edgePad
          : ax + 24;
      const minY = Math.max(18, -rect.top + 68);
      const maxY = Math.max(
        ay + spec.restLength + 220,
        window.innerHeight - rect.top - spec.height - 16
      );
      s.x = Math.max(minX, Math.min(maxX, nextX));
      s.y = Math.max(minY, Math.min(maxY, nextY));
    }

    const targetAngle = Math.max(
      -0.62,
      Math.min(0.62, Math.atan2(s.x - ax, Math.max(45, s.y - ay)) * 0.8 + s.vx * 0.00018)
    );
    s.angle += (targetAngle - s.angle) * 0.35;
    s.omega = 0;

    s.lastPointerX = px;
    s.lastPointerY = py;
    s.lastMoveTime = now;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = physicsRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    setIsDragging(false);

    const maxSpeed = 1400;
    const speed = Math.hypot(s.vx, s.vy);
    if (speed > maxSpeed) {
      const scale = maxSpeed / speed;
      s.vx *= scale;
      s.vy *= scale;
    }

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleCardDoubleClick = () => {
    setIsFlipped((prev) => !prev);
  };

  const activeSpec = isCompact ? MOBILE_CARD : DESKTOP_CARD;

  return (
    <div className={`relative flex flex-col items-center w-full max-w-full overflow-visible select-none ${isDragging ? 'z-50' : 'z-20'}`}>
      {/* Interactive Physics Stage */}
      <div
        ref={stageRef}
        className="relative w-full max-w-[400px] h-[452px] sm:h-[566px] overflow-visible"
      >
        {/* Top Minimal Hardware Anchor Bar (Flush with Header Border) */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
          aria-hidden="true"
        >
          <div className="w-11 sm:w-12 h-2.5 rounded-b-md bg-gradient-to-b from-[#2C2C30] to-[#161618] border-x border-b border-[#D4AF7A]/40 shadow-[0_4px_12px_rgba(0,0,0,0.6)]" />
        </div>

        {/* Realistic Single Vertical Woven Nylon Lanyard SVG */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-10"
          aria-hidden="true"
        >
          <defs>
            {/* Cylindrical soft shading across the matte black woven strap */}
            <linearGradient id="nylonStrapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#141416" />
              <stop offset="18%" stopColor="#2A2A2E" />
              <stop offset="50%" stopColor="#323236" />
              <stop offset="82%" stopColor="#262629" />
              <stop offset="100%" stopColor="#121214" />
            </linearGradient>

            {/* Fine realistic ribbed nylon fabric weave texture */}
            <pattern
              id="nylonWeavePattern"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="2"
                x2="6"
                y2="2"
                stroke="rgba(255,255,255,0.055)"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="5"
                x2="6"
                y2="5"
                stroke="rgba(0,0,0,0.22)"
                strokeWidth="1"
              />
              <line
                x1="3"
                y1="0"
                x2="3"
                y2="6"
                stroke="rgba(255,255,255,0.025)"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>

          {/* Soft ambient shadow behind strap */}
          <path
            ref={strapShadowRef}
            fill="none"
            stroke="rgba(0, 0, 0, 0.55)"
            strokeWidth={isCompact ? 16 : 20}
            strokeLinecap="round"
            style={{ filter: 'blur(5px)' }}
          />
          {/* Base strap body */}
          <path ref={strapBodyRef} fill="url(#nylonStrapGrad)" />
          {/* Ribbed nylon texture layer */}
          <path ref={strapWeaveRef} fill="url(#nylonWeavePattern)" />
          {/* Subtle central fabric sheen */}
          <path
            ref={strapHighlightRef}
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={isCompact ? 5 : 6}
          />
          {/* Clean solid hem edges (zero dashed stitches) */}
          <path
            ref={strapEdgeLeftRef}
            fill="none"
            stroke="rgba(212, 175, 122, 0.35)"
            strokeWidth="0.9"
          />
          <path
            ref={strapEdgeRightRef}
            fill="none"
            stroke="rgba(212, 175, 122, 0.35)"
            strokeWidth="0.9"
          />
        </svg>

        {/* Hanging Physical Card Assembly */}
        <div
          ref={cardWrapperRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={handleCardDoubleClick}
          style={{
            width: activeSpec.width,
            height: activeSpec.height,
            transformOrigin: 'top center',
            touchAction: 'none',
          }}
          className={`absolute top-0 left-0 ${
            isDragging ? 'cursor-grabbing z-50' : 'cursor-grab z-20'
          }`}
          role="region"
          aria-label="Interactive hanging identity card for Al Amin Ifran. Drag to swing or double-click to flip."
        >
          {/* Realistic Folded Strap Cuff + Brushed Gold Metal Swivel Clip */}
          <div
            className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
            aria-hidden="true"
          >
            {/* Crimped metal strap fold bar */}
            <div className="w-[22px] sm:w-[24px] h-[11px] rounded-[2px] bg-gradient-to-r from-[#8D6E42] via-[#E5C99C] to-[#7B5F38] shadow-[0_2px_6px_rgba(0,0,0,0.65)] border border-[#3B2B17]/70 flex items-center justify-center">
              <div className="w-3.5 h-[1.5px] bg-[#2C2011]/55 rounded-full" />
            </div>
            {/* Swivel ring */}
            <div className="w-3.5 h-3.5 -mt-[2px] rounded-full border-[2.5px] border-[#D4AF7A] bg-[#0B0B0C]/60 shadow-sm" />
            {/* Flat badge hook clamp entering card slot */}
            <div className="w-7 h-4 -mt-[3px] rounded-[3px] bg-gradient-to-b from-[#EBD1A7] via-[#C39B62] to-[#755A34] shadow-[0_4px_10px_rgba(0,0,0,0.55)] border border-[#3B2B17]/60 flex items-center justify-center">
              <div className="w-3.5 h-[2px] rounded-full bg-[#2B1F11]/60" />
            </div>
          </div>

          {/* 3D Perspective Container */}
          <div className="badge-perspective w-full h-full pt-2">
            <div
              className={`badge-flipper relative w-full h-full ${
                isFlipped ? 'is-flipped' : ''
              }`}
            >
              {/* FRONT FACE (Matte Obsidian + Champagne Gold) */}
              <div className="badge-face absolute inset-0 rounded-[18px] bg-[#141416] shadow-[0_28px_56px_-12px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/15 overflow-hidden flex flex-col">
                <div
                  ref={sheenFrontRef}
                  className="badge-sheen absolute -inset-x-24 -inset-y-6 pointer-events-none z-20"
                  aria-hidden="true"
                />

                {/* Top Header Band */}
                <div
                  className={`relative z-10 bg-[#1B1B1E] text-[#F5F4F0] flex flex-col items-center border-b border-[#D4AF7A]/25 shrink-0 ${
                    isCompact ? 'px-4 pt-3 pb-2' : 'px-5 pt-4 pb-3'
                  }`}
                >
                  <div
                    className={`rounded-full bg-[#09090A] shadow-inner border border-white/15 ${
                      isCompact ? 'w-9 h-2 mb-1.5' : 'w-11 h-2.5 mb-2.5'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="w-full flex items-center justify-between">
                    <span
                      className={`font-mono tracking-[0.14em] uppercase text-[#E6E5E0] font-medium ${
                        isCompact ? 'text-[9.5px]' : 'text-[10.5px]'
                      }`}
                    >
                      Identity Card
                    </span>
                    <span
                      className={`font-mono text-[#D4AF7A] ${
                        isCompact ? 'text-[9.5px]' : 'text-[10.5px]'
                      }`}
                    >
                      Dhaka, BD
                    </span>
                  </div>
                </div>

                {/* Main Card Body */}
                <div
                  className={`relative z-10 flex-1 min-h-0 flex flex-col items-center ${
                    isCompact ? 'px-4 pt-3 pb-3' : 'px-5 pt-3.5 pb-3.5'
                  }`}
                >
                  {/* Exact Original Unmodified Photo — Pure CSS Zoom (zero re-compression) */}
                  <div
                    className={`relative rounded-[12px] overflow-hidden bg-[#1B1B1E] border border-[#D4AF7A]/40 shadow-[0_8px_20px_-10px_rgba(0,0,0,0.7)] shrink-0 ${
                      isCompact ? 'w-[116px] h-[134px]' : 'w-[136px] h-[156px]'
                    }`}
                  >
                    <img
                      src="/assets/aistudio/IMG_6059_b34a1935.JPG"
                      alt="Al Amin Ifran"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="pointer-events-none select-none"
                      style={{
                        position: 'absolute',
                        width: '295%',
                        maxWidth: 'none',
                        height: 'auto',
                        left: '-94.55%',
                        top: 0,
                        transform: 'translateY(-54.5%)',
                      }}
                    />
                  </div>

                  {/* Name & Role */}
                  <div className={`${isCompact ? 'mt-2.5' : 'mt-3'} text-center w-full shrink-0`}>
                    <h2
                      className={`font-display font-semibold tracking-tight text-[#FFFFFF] leading-tight ${
                        isCompact ? 'text-[18px]' : 'text-[21px]'
                      }`}
                    >
                      {PROFILE.name}
                    </h2>
                    <p
                      className={`mt-1 font-serif italic text-[#D4AF7A] leading-snug ${
                        isCompact ? 'text-[11.5px]' : 'text-[13px]'
                      }`}
                    >
                      Developer · Designer · Security
                    </p>
                  </div>

                  {/* Clean Printed Spec Row */}
                  <div
                    className={`mt-auto w-full border-t border-white/12 grid grid-cols-2 gap-3 text-left shrink-0 ${
                      isCompact ? 'pt-2' : 'pt-2.5'
                    }`}
                  >
                    <div>
                      <div className="text-[10px] text-[#A6A6AB]">Blood Group</div>
                      <div
                        className={`font-mono font-medium text-[#E6CCA4] tabular-nums ${
                          isCompact ? 'text-[11px]' : 'text-[12.5px]'
                        }`}
                      >
                        A+ Positive
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#A6A6AB]">Location</div>
                      <div
                        className={`font-medium text-[#FFFFFF] ${
                          isCompact ? 'text-[11px]' : 'text-[12.5px]'
                        }`}
                      >
                        Dhaka, BD
                      </div>
                    </div>
                  </div>

                  {/* Transparent Vertical-Stripe Barcode -> Facebook Profile (no white box, no text label) */}
                  <div
                    className={`w-full flex items-center justify-center border-t border-white/10 shrink-0 ${
                      isCompact ? 'mt-2 pt-2' : 'mt-3 pt-2.5'
                    }`}
                  >
                    <svg
                      ref={barcodeRef}
                      className={`w-full block ${isCompact ? 'h-[22px]' : 'h-[26px]'}`}
                      preserveAspectRatio="xMidYMid meet"
                      role="img"
                      aria-label="Barcode for Al Amin Ifran Facebook profile"
                    />
                  </div>
                </div>
              </div>

              {/* BACK FACE (Bright Elevated Graphite Charcoal + Crisp White & Champagne Gold) */}
              <div className="badge-face badge-back absolute inset-0 rounded-[18px] bg-gradient-to-b from-[#2A2A2E] via-[#232326] to-[#1C1C1F] text-[#FFFFFF] shadow-[0_28px_56px_-12px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.28)] border border-white/24 overflow-hidden flex flex-col">
                <div
                  ref={sheenBackRef}
                  className="badge-sheen absolute -inset-x-24 -inset-y-6 pointer-events-none z-20"
                  aria-hidden="true"
                />

                <div
                  className={`relative z-10 bg-[#322C23] border-b border-[#D4AF7A]/30 flex flex-col items-center shrink-0 ${
                    isCompact ? 'px-4 pt-3 pb-2' : 'px-5 pt-5 pb-3.5'
                  }`}
                >
                  <div
                    className={`rounded-full bg-[#111113] shadow-inner border border-white/20 ${
                      isCompact ? 'w-9 h-2 mb-1.5' : 'w-11 h-2.5 mb-3'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="w-full flex items-center justify-between">
                    <span
                      className={`font-mono tracking-[0.14em] uppercase text-[#F5F4F0] font-medium ${
                        isCompact ? 'text-[9.5px]' : 'text-[10.5px]'
                      }`}
                    >
                      Personal Record
                    </span>
                    <span
                      className={`font-mono text-[#E6CCA4] tabular-nums ${
                        isCompact ? 'text-[9.5px]' : 'text-[10.5px]'
                      }`}
                    >
                      BD · 2008
                    </span>
                  </div>
                </div>

                <div
                  className={`relative z-10 flex-1 min-h-0 flex flex-col justify-between ${
                    isCompact ? 'px-4 py-3' : 'px-5 py-4'
                  }`}
                >
                  <dl
                    className={`${
                      isCompact ? 'space-y-1.5 text-[11px]' : 'space-y-2.5 text-[12.5px]'
                    }`}
                  >
                    <div className={`flex justify-between gap-2 border-b border-white/14 ${isCompact ? 'pb-1.5' : 'pb-1.5'}`}>
                      <dt className="text-[#C7C7CC] shrink-0">Full Name</dt>
                      <dd className="text-right font-semibold text-[#FFFFFF] whitespace-nowrap">
                        {PROFILE.name}
                      </dd>
                    </div>
                    <div className={`flex justify-between gap-2 border-b border-white/14 ${isCompact ? 'pb-1.5' : 'pb-1.5'}`}>
                      <dt className="text-[#C7C7CC] shrink-0">Date of Birth</dt>
                      <dd className="text-right font-mono font-medium tabular-nums text-[#FFFFFF] whitespace-nowrap">
                        20 Feb 2008
                      </dd>
                    </div>
                    <div className={`flex justify-between gap-2 border-b border-white/14 ${isCompact ? 'pb-1.5' : 'pb-1.5'}`}>
                      <dt className="text-[#C7C7CC] shrink-0">Blood Group</dt>
                      <dd className="text-right font-mono font-medium text-[#E6CCA4] whitespace-nowrap">
                        A+ (Positive)
                      </dd>
                    </div>
                    <div className={`flex justify-between gap-2 border-b border-white/14 ${isCompact ? 'pb-1.5' : 'pb-1.5'}`}>
                      <dt className="text-[#C7C7CC] shrink-0">Religion</dt>
                      <dd className="text-right font-medium text-[#FFFFFF]">
                        Islam
                      </dd>
                    </div>
                    <div className={`flex justify-between gap-2 border-b border-white/14 ${isCompact ? 'pb-1.5' : 'pb-1.5'}`}>
                      <dt className="text-[#C7C7CC] shrink-0">Education</dt>
                      <dd className="text-right font-medium text-[#FFFFFF] whitespace-nowrap">
                        Class 12 · Science
                      </dd>
                    </div>
                    <div className={`flex justify-between gap-2 border-b border-white/14 ${isCompact ? 'pb-1.5' : 'pb-1.5'}`}>
                      <dt className="text-[#C7C7CC] shrink-0">Board</dt>
                      <dd className="text-right font-medium text-[#FFFFFF] whitespace-nowrap">
                        Dhaka Board
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 pt-0.5">
                      <dt className="text-[#C7C7CC]">Contact Email</dt>
                      <dd
                        className={`font-mono font-medium text-[#F5F4F0] whitespace-nowrap ${
                          isCompact ? 'text-[10.5px]' : 'text-[11px]'
                        }`}
                      >
                        {PROFILE.personal.email}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-2.5 border-t border-white/14 flex items-end justify-between shrink-0">
                    <div>
                      <div
                        className={`font-serif italic text-[#E6CCA4] leading-none ${
                          isCompact ? 'text-[16.5px]' : 'text-[18.5px]'
                        }`}
                      >
                        Al Amin Ifran
                      </div>
                      <div className="mt-1 text-[10px] text-[#C7C7CC]">
                        Dhaka, Bangladesh
                      </div>
                    </div>
                    <div className="font-mono text-[10px] text-[#C7C7CC] tabular-nums">
                      02 / 02
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Positioned cleanly below the swinging card — only Flip Card retained */}
      <div className="mt-6 flex items-center justify-center z-20">
        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-[#0B0B0C] bg-[#D4AF7A] hover:bg-[#E6CCA4] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CCA4]"
        >
          <RotateCw className="w-4 h-4" />
          {isFlipped ? 'Show Front' : 'Flip Card'}
        </button>
      </div>

      <p className="mt-2.5 px-4 text-[11.5px] sm:text-[12px] text-[#8A8A91] text-center">
        Drag and release the card to swing it
      </p>
    </div>
  );
}
