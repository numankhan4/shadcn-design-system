"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Button } from "@c4/reactui/components/ui/Button";
import { ChevronsLeftRight } from "@c4/shad-icons";

interface ImageSplitterProps {
  left: string;
  right: string;
  leftAlt?: string;
  rightAlt?: string;
  ratio?: string; // "16/9", "4/3", "1/1" etc.
}

export default function ImageSplitter({
  left,
  right,
  leftAlt = "Left Image",
  rightAlt = "Right Image",
  ratio = "16/9",
}: ImageSplitterProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const dragging = useRef(false);
  const frame = useRef<number | null>(null);

  // Divider state
  const [dividerX, setDividerX] = useState(50);

  // Target position for easing
  const targetX = useRef(50);

  // Compute targetX from pointer X position
  const updateTargetFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;

    targetX.current = Math.max(0, Math.min(100, x));
  }, []);

  // Animation loop for smooth mask movement
  const updateSmooth = useCallback(() => {
    setDividerX((prev) => {
      // during drag  follow instantly with no easing
      if (dragging.current) return targetX.current;

      // after drag  ease smoothly
      const diff = Math.abs(targetX.current - prev);
      if (diff < 0.1) return targetX.current;

      return prev + (targetX.current - prev) * 0.25;
    });

    frame.current = requestAnimationFrame(updateSmooth);
  }, []);

  // Start animation loop
  useEffect(() => {
    frame.current = requestAnimationFrame(updateSmooth);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [updateSmooth]);

  // Pointer handlers (NO window listeners needed)
  const handlePointerDown = (e: React.PointerEvent) => {
    dragging.current = true;

    // Capture pointer so drag continues even if cursor leaves button
    e.currentTarget.setPointerCapture(e.pointerId);

    updateTargetFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateTargetFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-lg select-none"
      style={{ aspectRatio: ratio }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Right static image */}
      <img
        src={right}
        alt={rightAlt}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none rounded-tl-2xl rounded-bl-2xl"
        draggable={false}
      />

      {/* Left masked image */}
      <img
        src={left}
        alt={leftAlt}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        draggable={false}
        style={{
          clipPath: `inset(0 ${100 - dividerX}% 0 0)`,
          willChange: "clip-path",
        }}
      />

      {/* Vertical divider line */}
      <div
        className="absolute top-0 h-full w-0.5 bg-white z-20"
        style={{
          left: `${dividerX}%`,
          transform: "translateX(-50%)",
          willChange: "left",
        }}
      />

      {/* Drag handle */}
      <Button
        variant="secondary"
        size="icon"
        aria-label="Drag image comparison divider"
        onPointerDown={handlePointerDown}
        className="absolute top-1/2 -translate-y-1/2 w-6 h-5 rounded-sm bg-black text-white shadow border z-30 cursor-col-resize hover:bg-black"
        style={{
          left: `${dividerX}%`,
          transform: "translate(-50%, -50%)",
          willChange: "left",
        }}
      >
        <ChevronsLeftRight />
      </Button>
    </div>
  );
}