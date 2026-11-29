import React, { useState, useEffect, useRef } from "react";

interface Point {
    x: number;
    y: number;
}

const TRAIL_MAX_LENGTH = 24;

const CursorTrail: React.FC = () => {
    const trailHistoryRef = useRef<Point[]>([]);
    const [trailPoints, setTrailPoints] = useState<Point[]>([]);
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const animFrameRef = useRef<number | null>(null);
    const isMovingRef = useRef<boolean>(false);
    const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent): void => {
            setIsVisible(true);
            const currentPos: Point = {
                x: e.clientX,
                y: e.clientY,
            };

            trailHistoryRef.current.unshift(currentPos);
            if (trailHistoryRef.current.length > TRAIL_MAX_LENGTH) {
                trailHistoryRef.current.pop();
            }

            isMovingRef.current = true;
            if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
            stopTimerRef.current = setTimeout(() => {
                isMovingRef.current = false;
            }, 60);
        };

        const handleMouseLeave = (): void => {
            setIsVisible(false);
        };

        window.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseleave", handleMouseLeave);

        let active = true;
        const animate = (): void => {
            if (!active) return;
            if (!isMovingRef.current && trailHistoryRef.current.length > 1) {
                trailHistoryRef.current.pop();
            }
            setTrailPoints([...trailHistoryRef.current]);
            animFrameRef.current = requestAnimationFrame(animate);
        };

        animFrameRef.current = requestAnimationFrame(animate);

        return () => {
            active = false;
            if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
            if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    if (!isVisible || trailPoints.length < 2) return null;

    return (
        <svg className="pointer-events-none fixed inset-0 w-full h-full z-50 overflow-hidden">
            <defs>
                <filter id="globalRedLaserGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {trailPoints.map((pt, i) => {
                if (i === trailPoints.length - 1) return null;
                const nextPt = trailPoints[i + 1];
                const progress = i / (trailPoints.length - 1);

                // Extra fine & thin laser line width tapering from 2.8px down to 0.5px
                const coreWidth = Math.max(0.5, 2.8 - progress * 2.3);
                const auraWidth = Math.max(1, 5.5 - progress * 4.5);

                return (
                    <g key={i}>
                        {/* Outer Ambient Glow Line */}
                        <line
                            x1={pt.x}
                            y1={pt.y}
                            x2={nextPt.x}
                            y2={nextPt.y}
                            stroke="#dc2626"
                            strokeWidth={auraWidth}
                            strokeLinecap="round"
                            opacity="0.3"
                        />
                        {/* Core Solid Red Line */}
                        <line
                            x1={pt.x}
                            y1={pt.y}
                            x2={nextPt.x}
                            y2={nextPt.y}
                            stroke="#dc2626"
                            strokeWidth={coreWidth}
                            strokeLinecap="round"
                            filter="url(#globalRedLaserGlow)"
                        />
                    </g>
                );
            })}

            <circle
                cx={trailPoints[0].x}
                cy={trailPoints[0].y}
                r="3"
                fill="#dc2626"
                className="drop-shadow-[0_0_8px_#dc2626]"
            />
        </svg>
    );
};

export default CursorTrail;
