"use client";

import React, { useEffect, useRef } from "react";

interface HelixCanvasProps {
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface BreachNode {
  id: string;
  label: string;
  sub: string;
  rx: number; // relative x (0..1)
  ry: number; // relative y (0..1)
  phase: number;
  threat: boolean;
}

const BREACH_NODES: BreachNode[] = [
  { id: "n1", label: "172.16.44.89", sub: "CORRIDOR MAC // A4:83:E7", rx: 0.57, ry: 0.22, phase: 0.0, threat: true },
  { id: "n2", label: "AP-BIO-02", sub: "01:45 AM // ACCESS POINT", rx: 0.77, ry: 0.16, phase: 1.3, threat: false },
  { id: "n3", label: "B204-PC03", sub: "WORKSTATION // SSH HOST", rx: 0.86, ry: 0.42, phase: 2.4, threat: false },
  { id: "n4", label: "PELAGOS_V4", sub: "SYNTHETIC ENZYME WEIGHTS", rx: 0.67, ry: 0.48, phase: 3.6, threat: true },
  { id: "n5", label: "RELAY-EXT-99", sub: "198.51.100.99 // EXFIL", rx: 0.83, ry: 0.74, phase: 4.9, threat: true },
  { id: "n6", label: "RFID #BIO-409", sub: "LAB B-204 // 01:40 AM", rx: 0.59, ry: 0.68, phase: 5.5, threat: false },
];

const BREACH_EDGES: Array<[number, number, boolean]> = [
  [0, 1, true],
  [1, 2, false],
  [0, 3, true],
  [2, 3, false],
  [3, 4, true],
  [5, 2, false],
  [5, 3, false],
];

export function HelixCanvas({ className = "" }: HelixCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 28 : 75;
    const lensRadius = isMobile ? 0 : 145;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    motionQuery.addEventListener("change", onMotionChange);

    let mouseX = -1000;
    let mouseY = -1000;
    let isMouseOver = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) * dpr;
      mouseY = (e.clientY - rect.top) * dpr;
      isMouseOver = true;
    };

    const handleMouseLeave = () => {
      isMouseOver = false;
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width * dpr,
        y: Math.random() * height * dpr,
        vx: (Math.random() - 0.5) * 0.22 * dpr,
        vy: (0.25 + Math.random() * 0.55) * dpr,
        size: (0.7 + Math.random() * 1.3) * dpr,
        alpha: 0.12 + Math.random() * 0.28,
      });
    }

    const resize = () => {
      if (!canvas) return;
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener("resize", resize);

    const numRungs = isMobile ? 34 : 52;
    const helixRadius = isMobile ? 54 * dpr : 108 * dpr;
    const rungSpacing = isMobile ? 22 * dpr : 26 * dpr;
    let rotationAngle = 0;
    let time = 0;

    let isTabVisible = true;
    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const render = () => {
      if (!isTabVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const actualWidth = canvas.width;
      const actualHeight = canvas.height;
      // Offset right on desktop so right half hosts interactive Crime-Scene & Bio-Server canvas
      const helixCenterX = isMobile ? actualWidth * 0.52 : actualWidth * 0.72;
      const helixStartY = (actualHeight - numRungs * rungSpacing) * 0.45;

      if (!prefersReducedMotion) {
        rotationAngle += 0.0055;
        time += 0.016;
      }

      // 1. Atmospheric dust particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y > actualHeight) {
            p.y = -8;
            p.x = Math.random() * actualWidth;
          }
          if (p.x < 0) p.x = actualWidth;
          if (p.x > actualWidth) p.x = 0;
        }
        ctx.fillStyle = `rgba(234, 227, 210, ${p.alpha * 0.35})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Bio-Server Breach Constellation (Desktop & Tablet emphasis)
      const computedNodes = BREACH_NODES.map((node) => {
        const driftX = prefersReducedMotion ? 0 : Math.sin(time * 0.6 + node.phase) * 9 * dpr;
        const driftY = prefersReducedMotion ? 0 : Math.cos(time * 0.5 + node.phase) * 7 * dpr;
        const baseX = (isMobile ? actualWidth * (0.2 + (node.rx - 0.5) * 1.4) : actualWidth * node.rx) + driftX;
        const baseY = actualHeight * (node.ry * 0.72) + driftY;

        let proximity = 0;
        if (isMouseOver && lensRadius > 0) {
          const dist = Math.hypot(baseX - mouseX, baseY - mouseY);
          if (dist < lensRadius * 1.4 * dpr) {
            proximity = Math.max(0, 1 - dist / (lensRadius * 1.4 * dpr));
          }
        }
        return { ...node, x: baseX, y: baseY, proximity };
      });

      // Draw Intrusion Vector Edges & Traveling Signal Pulses
      for (let eIdx = 0; eIdx < BREACH_EDGES.length; eIdx++) {
        const [aIdx, bIdx, isThreatEdge] = BREACH_EDGES[eIdx];
        const nA = computedNodes[aIdx];
        const nB = computedNodes[bIdx];
        if (!nA || !nB) continue;

        const edgeHighlight = Math.max(nA.proximity, nB.proximity);
        const alpha = (isMobile ? 0.08 : 0.14) + edgeHighlight * 0.45;
        const color = isThreatEdge
          ? `rgba(255, 42, 75, ${alpha})`
          : `rgba(0, 229, 255, ${alpha})`;

        // Enzyme/neural filament bezier curve
        const midX = (nA.x + nB.x) / 2;
        const midY = (nA.y + nB.y) / 2 + (eIdx % 2 === 0 ? -18 : 18) * dpr;

        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = (0.85 + edgeHighlight * 1.2) * dpr;
        ctx.setLineDash(isThreatEdge ? [4 * dpr, 4 * dpr] : []);
        ctx.moveTo(nA.x, nA.y);
        ctx.quadraticCurveTo(midX, midY, nB.x, nB.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated packet pulse along edge
        if (!prefersReducedMotion) {
          const t = (time * (isThreatEdge ? 0.38 : 0.26) + eIdx * 0.21) % 1;
          const invT = 1 - t;
          const px = invT * invT * nA.x + 2 * invT * t * midX + t * t * nB.x;
          const py = invT * invT * nA.y + 2 * invT * t * midY + t * t * nB.y;

          ctx.beginPath();
          ctx.fillStyle = isThreatEdge
            ? `rgba(255, 42, 75, ${0.45 + edgeHighlight * 0.5})`
            : `rgba(0, 229, 255, ${0.45 + edgeHighlight * 0.5})`;
          ctx.arc(px, py, (1.6 + edgeHighlight * 1.4) * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw DNA Double Helix (intertwined behind/through constellation)
      interface RungData {
        y: number;
        x1: number;
        z1: number;
        x2: number;
        z2: number;
        index: number;
      }

      const rungs: RungData[] = [];
      for (let i = 0; i < numRungs; i++) {
        const y = helixStartY + i * rungSpacing;
        const angle = rotationAngle + i * 0.27;
        const x1 = helixCenterX + Math.cos(angle) * helixRadius;
        const z1 = Math.sin(angle) * helixRadius;
        const x2 = helixCenterX + Math.cos(angle + Math.PI) * helixRadius;
        const z2 = Math.sin(angle + Math.PI) * helixRadius;
        rungs.push({ y, x1, z1, x2, z2, index: i });
      }

      rungs.sort((a, b) => (a.z1 + a.z2) / 2 - (b.z1 + b.z2) / 2);

      for (let i = 0; i < rungs.length; i++) {
        const r = rungs[i];
        const midX = (r.x1 + r.x2) / 2;
        const midY = r.y;

        let lensIntensity = 0;
        if (isMouseOver && lensRadius > 0) {
          const dist = Math.hypot(midX - mouseX, midY - mouseY);
          if (dist < lensRadius * dpr) {
            lensIntensity = Math.max(0, 1 - dist / (lensRadius * dpr));
          }
        }

        const depthFactor = ((r.z1 + r.z2) / (helixRadius * 2) + 1) * 0.5;
        const baseAlpha = (isMobile ? 0.08 : 0.11) + depthFactor * 0.2;

        let strokeColor = `rgba(234, 227, 210, ${baseAlpha})`;
        let lineWidth = (0.85 + depthFactor * 0.65) * dpr;

        if (lensIntensity > 0) {
          const glowAlpha = Math.min(0.95, baseAlpha + lensIntensity * 0.78);
          strokeColor = `rgba(0, 229, 255, ${glowAlpha})`;
          lineWidth = (1.3 + lensIntensity * 2.1 + depthFactor) * dpr;
          ctx.shadowColor = "#00E5FF";
          ctx.shadowBlur = 12 * lensIntensity * dpr;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.moveTo(r.x1, r.y);
        ctx.lineTo(r.x2, r.y);
        ctx.stroke();

        // Strand Alpha Node
        const node1Dist = Math.hypot(r.x1 - mouseX, r.y - mouseY);
        const node1InLens = isMouseOver && node1Dist < lensRadius * dpr;
        const node1Radius = (1.8 + depthFactor * 1.5 + (node1InLens ? 2.2 : 0)) * dpr;

        ctx.beginPath();
        ctx.fillStyle = node1InLens
          ? r.index % 2 === 0
            ? "#00E5FF"
            : "#FF2A4B"
          : `rgba(234, 227, 210, ${baseAlpha * 1.45})`;
        ctx.arc(r.x1, r.y, node1Radius, 0, Math.PI * 2);
        ctx.fill();

        // Strand Beta Node
        const node2Dist = Math.hypot(r.x2 - mouseX, r.y - mouseY);
        const node2InLens = isMouseOver && node2Dist < lensRadius * dpr;
        const node2Radius = (1.8 + (1 - depthFactor) * 1.5 + (node2InLens ? 2.2 : 0)) * dpr;

        ctx.beginPath();
        ctx.fillStyle = node2InLens
          ? r.index % 2 === 0
            ? "#FF2A4B"
            : "#00E5FF"
          : `rgba(0, 229, 255, ${baseAlpha * 1.15})`;
        ctx.arc(r.x2, r.y, node2Radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
      }

      // 3. Draw Forensic Nodes & Cursor Proximity Telemetry Labels
      if (!isMobile) {
        for (let i = 0; i < computedNodes.length; i++) {
          const n = computedNodes[i];
          const ringRadius = (5 + n.proximity * 6) * dpr;
          const baseCol = n.threat ? "255, 42, 75" : "0, 229, 255";

          // Outer reticle ring
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${baseCol}, ${0.24 + n.proximity * 0.65})`;
          ctx.lineWidth = (0.9 + n.proximity * 0.8) * dpr;
          ctx.arc(n.x, n.y, ringRadius, 0, Math.PI * 2);
          ctx.stroke();

          // Core node dot
          ctx.beginPath();
          ctx.fillStyle = `rgba(${baseCol}, ${0.65 + n.proximity * 0.35})`;
          ctx.arc(n.x, n.y, (2.2 + n.proximity * 1.4) * dpr, 0, Math.PI * 2);
          ctx.fill();

          // Cursor tether vector when inside scan radius
          if (n.proximity > 0.25 && isMouseOver) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${baseCol}, ${n.proximity * 0.28})`;
            ctx.lineWidth = 0.7 * dpr;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.stroke();
          }

          // Micro node telemetry label (always subtly visible, sharpens inside lens)
          ctx.font = `${9 * dpr}px "JetBrains Mono", monospace`;
          ctx.fillStyle = `rgba(234, 227, 210, ${0.28 + n.proximity * 0.68})`;
          ctx.fillText(n.label, n.x + 11 * dpr, n.y - 2 * dpr);

          if (n.proximity > 0.15) {
            ctx.font = `${7.5 * dpr}px "JetBrains Mono", monospace`;
            ctx.fillStyle = `rgba(${baseCol}, ${0.5 + n.proximity * 0.5})`;
            ctx.fillText(n.sub, n.x + 11 * dpr, n.y + 8 * dpr);
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
    />
  );
}

export default HelixCanvas;
