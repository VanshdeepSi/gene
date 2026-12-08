"use client";

import React, { useEffect, useRef, useState } from "react";

interface TouchRipple {
  id: number;
  x: number;
  y: number;
}

export function MagnifierCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [ripples, setRipples] = useState<TouchRipple[]>([]);

  // High-precision spring/lerp physics state
  const targetPos = useRef({ x: -300, y: -300 });
  const currentPos = useRef({ x: -300, y: -300 });
  const velocity = useRef({ vx: 0, vy: 0 });
  const lastCssVars = useRef({ x: -300, y: -300 });
  const lastTimeRef = useRef<number>(0);
  const hoveringRef = useRef(false);
  const visibleRef = useRef(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const isTouchDevice =
      typeof window !== "undefined" &&
      ("ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia("(pointer: coarse)").matches);

    if (isTouchDevice) {
      setIsTouch(true);

      const handleTouchStart = (e: TouchEvent) => {
        const touch = e.touches[0];
        if (!touch) return;
        const id = Date.now() + Math.random();
        setRipples((prev) => [...prev.slice(-3), { id, x: touch.clientX, y: touch.clientY }]);
        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id));
        }, 550);
      };

      window.addEventListener("touchstart", handleTouchStart, { passive: true });
      return () => window.removeEventListener("touchstart", handleTouchStart);
    }

    document.body.classList.add("has-custom-cursor");

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    motionQuery.addEventListener("change", onMotionChange);

    const onPointerMove = (e: PointerEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
        // Snap immediately on first entrance so cursor doesn't fly across from offscreen
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
      }

      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = Boolean(
          target.closest(
            "a, button, input, select, textarea, [role='button'], .clickable-target, label"
          )
        );
        if (isClickable !== hoveringRef.current) {
          hoveringRef.current = isClickable;
          setIsHoveringClickable(isClickable);
        }
      }
    };

    const onPointerDown = () => setIsMouseDown(true);
    const onPointerUp = () => setIsMouseDown(false);
    const onPointerLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };
    const onPointerEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.documentElement.addEventListener("pointerenter", onPointerEnter);

    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      if (prefersReducedMotion) {
        currentPos.current.x = targetPos.current.x;
        currentPos.current.y = targetPos.current.y;
        velocity.current.vx = 0;
        velocity.current.vy = 0;
      } else {
        // Underdamped critically tuned spring-lerp for weighty forensic lens inertia
        const stiffness = 360;
        const damping = 34;
        const ax =
          (targetPos.current.x - currentPos.current.x) * stiffness -
          velocity.current.vx * damping;
        const ay =
          (targetPos.current.y - currentPos.current.y) * stiffness -
          velocity.current.vy * damping;

        velocity.current.vx += ax * dt;
        velocity.current.vy += ay * dt;
        currentPos.current.x += velocity.current.vx * dt;
        currentPos.current.y += velocity.current.vy * dt;
      }

      if (cursorRef.current) {
        const tx = currentPos.current.x - 21;
        const ty = currentPos.current.y - 21;
        // Subtle velocity-based tilt (clamped +/- 4 deg) for tactile glass feel
        const tilt = prefersReducedMotion
          ? 0
          : Math.max(-4, Math.min(4, velocity.current.vx * 0.0045));
        cursorRef.current.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }

      const dx = Math.abs(currentPos.current.x - lastCssVars.current.x);
      const dy = Math.abs(currentPos.current.y - lastCssVars.current.y);
      if (dx > 0.4 || dy > 0.4) {
        lastCssVars.current.x = currentPos.current.x;
        lastCssVars.current.y = currentPos.current.y;
        document.documentElement.style.setProperty(
          "--cursor-x",
          `${currentPos.current.x.toFixed(1)}px`
        );
        document.documentElement.style.setProperty(
          "--cursor-y",
          `${currentPos.current.y.toFixed(1)}px`
        );
      }

      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.documentElement.removeEventListener("pointerenter", onPointerEnter);
      motionQuery.removeEventListener("change", onMotionChange);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  // Touch fallback: crisp cyan/crimson forensic tap ripple
  if (isTouch) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
      >
        {ripples.map((r) => (
          <span
            key={r.id}
            style={{ left: r.x, top: r.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#00E5FF]/60 animate-ping"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] select-none will-change-transform hidden md:block transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        transform: "translate3d(-300px, -300px, 0)",
      }}
      aria-hidden="true"
    >
      <div
        className={`transition-transform duration-150 ease-out origin-[21px_21px] ${
          isMouseDown ? "scale-90" : isHoveringClickable ? "scale-[1.22]" : "scale-100"
        }`}
      >
        <svg
          width="54"
          height="54"
          viewBox="0 0 54 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]"
        >
          <defs>
            <radialGradient id="uvLensTint" cx="35%" cy="35%" r="65%">
              <stop
                offset="0%"
                stopColor={isHoveringClickable ? "#00E5FF" : "#EAE3D2"}
                stopOpacity={isHoveringClickable ? "0.18" : "0.08"}
              />
              <stop offset="70%" stopColor="#00E5FF" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#FF2A4B" stopOpacity="0.09" />
            </radialGradient>
          </defs>

          {/* Subtle chromatic dispersion edge arcs (refraction cue) */}
          <circle
            cx="20.4"
            cy="20.4"
            r="15.4"
            stroke="#00E5FF"
            strokeWidth="0.75"
            strokeOpacity={isHoveringClickable ? "0.7" : "0.35"}
          />
          <circle
            cx="21.6"
            cy="21.6"
            r="15.4"
            stroke="#FF2A4B"
            strokeWidth="0.75"
            strokeOpacity={isHoveringClickable ? "0.6" : "0.28"}
          />

          {/* Outer Dark Bezel Shadow */}
          <circle
            cx="21"
            cy="21"
            r="15.5"
            stroke="#05070A"
            strokeWidth="3.2"
          />

          {/* Primary Machined Rim */}
          <circle
            cx="21"
            cy="21"
            r="15.5"
            stroke={isHoveringClickable ? "#00E5FF" : "#EAE3D2"}
            strokeWidth={isHoveringClickable ? "1.6" : "1.2"}
            strokeOpacity={isHoveringClickable ? "0.95" : "0.75"}
            className="transition-colors duration-150"
          />

          {/* Glass Interior Fill with UV Tint */}
          <circle cx="21" cy="21" r="14" fill="url(#uvLensTint)" />

          {/* Curved Optical Specular Glint */}
          <path
            d="M12.5 14.5C14.5 11.2 18.2 9.8 21.8 10.2"
            stroke="#FFFFFF"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeOpacity="0.45"
          />

          {/* Calibration Tick Marks on Rim */}
          <path
            d="M21 5.5V8M21 34V36.5M5.5 21H8M34 21H36.5"
            stroke={isHoveringClickable ? "#00E5FF" : "#EAE3D2"}
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />

          {/* Center Crosshair Reticle */}
          <path
            d="M21 12.5V17M21 25V29.5M12.5 21H17M25 21H29.5"
            stroke={isHoveringClickable ? "#00E5FF" : "#EAE3D2"}
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity={isHoveringClickable ? "1" : "0.55"}
            className="transition-opacity duration-150"
          />

          {/* Focal Dot */}
          <circle
            cx="21"
            cy="21"
            r={isMouseDown ? "2.4" : isHoveringClickable ? "1.6" : "1.1"}
            fill={isHoveringClickable ? "#FF2A4B" : "#00E5FF"}
            className="transition-all duration-150"
          />

          {/* Machined Forensic Handle */}
          <path
            d="M32.5 32.5L47.5 47.5"
            stroke="#05070A"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M32.5 32.5L47.5 47.5"
            stroke="#EAE3D2"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeOpacity="0.88"
          />
          <circle
            cx="32.5"
            cy="32.5"
            r="2.1"
            fill={isHoveringClickable ? "#FF2A4B" : "#00E5FF"}
          />
        </svg>
      </div>
    </div>
  );
}

export default MagnifierCursor;
