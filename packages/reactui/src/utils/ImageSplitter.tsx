"use client";

import { useRef, useState, useEffect } from "react";
import { Button } from "../components";
import {ChevronsLeftRight, ChevronsUpDown} from "lucide-react";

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
                                          ratio = "16/9"
                                      }: ImageSplitterProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const dragging = useRef(false);
    const frame = useRef(0);

    // Divider state
    const [dividerX, setDividerX] = useState(50);

    // Target position for easing
    const targetX = useRef(50);

    // Animation loop for smooth mask movement
    const updateSmooth = () => {
        setDividerX(prev => {
            // during drag → follow instantly
            if (dragging.current) return targetX.current;

            // after drag → ease smoothly
            return prev + (targetX.current - prev) * 0.25;
        });

        frame.current = requestAnimationFrame(updateSmooth);
    };

    // Start animation loop
    useEffect(() => {
        frame.current = requestAnimationFrame(updateSmooth);
        return () => cancelAnimationFrame(frame.current);
    }, []);

    const handleMove = (e: PointerEvent) => {
        if (!dragging.current) return;

        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;

        // clamp 0–100 but allow continuous movement
        targetX.current = Math.max(0, Math.min(100, x));
    };

    const handleDown = () => {
        dragging.current = true;
    };

    const handleUp = () => {
        dragging.current = false;
    };

    // Register pointer listeners
    useEffect(() => {
        window.addEventListener("pointermove", handleMove);
        window.addEventListener("pointerup", handleUp);

        return () => {
            window.removeEventListener("pointermove", handleMove);
            window.removeEventListener("pointerup", handleUp);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="relative w-full overflow-hidden rounded-lg"
            style={{ aspectRatio: ratio }}
        >
            {/* Right static image */}
            <img
                src={right}
                alt={rightAlt}
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
            />

            {/* Left masked image */}
            <img
                src={left}
                alt={leftAlt}
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
                style={{
                    clipPath: `inset(0 ${100 - dividerX}% 0 0)`
                }}
            />

            {/* Vertical divider line */}
            <div
                className="absolute top-0 h-full w-[2px] bg-white z-20"
                style={{
                    left: `${dividerX}%`,
                    transform: "translateX(-50%)"
                }}
            />

            {/* Drag handle */}
            <Button
                variant="secondary"
                size="icon"
                onPointerDown={handleDown}
                className="absolute top-1/2 -translate-y-1/2 w-6 h-5 rounded-sm bg-black text-white shadow border z-30 cursor-col-resize hover:bg-black hover:text-white hover:opacity-1
        "
                style={{
                    left: `${dividerX}%`,
                    transform: "translate(-50%, -50%)"
                }}
            >
               <ChevronsLeftRight />
            </Button>
        </div>
    );
}
