
import { cn } from '../lib/utils';

interface HandVisualizerProps {
    fingerData: {
        thumb: number;
        index: number;
        middle: number;
        ring: number;
        little: number;
    };
    className?: string;
}

export function HandVisualizer({ fingerData, className }: HandVisualizerProps) {
    // Normalize 0-100 values to opacity or color intensity
    const getColor = (value: number) => {
        // 0 = relaxed (blue/gray), 100 = flexed (indigo/purple)
        // We'll use opacity on a base active color
        return `rgba(99, 102, 241, ${0.2 + (value / 100) * 0.8})`;
    };

    return (
        <div className={cn("relative flex items-center justify-center p-4", className)}>
            <svg
                viewBox="0 0 200 300"
                className="w-full h-full max-w-[300px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            >
                {/* Palm */}
                <path
                    d="M60 180 C 60 250, 140 250, 140 180 L 140 130 L 60 130 Z"
                    className="text-slate-200 fill-slate-100"
                />

                {/* Thumb */}
                <g transform="translate(40, 160) rotate(-45)">
                    <rect
                        x="0" y="0" width="30" height="60" rx="15"
                        className="transition-all duration-300"
                        style={{ fill: getColor(fingerData.thumb) }}
                    />
                </g>

                {/* Index */}
                <rect
                    x="65" y="60" width="18" height="70" rx="9"
                    className="transition-all duration-300"
                    style={{ fill: getColor(fingerData.index) }}
                />

                {/* Middle */}
                <rect
                    x="91" y="50" width="18" height="80" rx="9"
                    className="transition-all duration-300"
                    style={{ fill: getColor(fingerData.middle) }}
                />

                {/* Ring */}
                <rect
                    x="117" y="60" width="18" height="70" rx="9"
                    className="transition-all duration-300"
                    style={{ fill: getColor(fingerData.ring) }}
                />

                {/* Little */}
                <rect
                    x="143" y="80" width="16" height="50" rx="8"
                    className="transition-all duration-300"
                    style={{ fill: getColor(fingerData.little) }}
                />
            </svg>
            {/* Labels */}
            <div className="absolute top-0 w-full flex justify-between px-4 text-xs text-slate-400 font-mono">
                <span>Thumb: {Math.round(fingerData.thumb)}%</span>
                <span>Little: {Math.round(fingerData.little)}%</span>
            </div>
        </div>
    );
}
