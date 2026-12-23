import type { CSSProperties } from "react";

/** Color tiers by number of places in the cluster. */
function clusterColors(count: number) {
    if (count >= 25) return { gradient: "linear-gradient(135deg, #f43f5e, #f59e0b)", glow: "rgba(244, 63, 94, 0.5)" };
    if (count >= 5) return { gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)", glow: "rgba(99, 102, 241, 0.5)" };
    return { gradient: "linear-gradient(135deg, #06b6d4, #10b981)", glow: "rgba(6, 182, 212, 0.4)" };
}

export function ClusterMarker({ count }: { count: number }) {
    const size = 38 + Math.min(count, 100) * 0.45;
    const { gradient, glow } = clusterColors(count);
    const style = {
        width: `${size}px`,
        height: `${size}px`,
        "--cluster-gradient": gradient,
        "--cluster-glow": glow,
    } as CSSProperties;

    return (
        <div className="cluster" style={style}>
            <div className="cluster-glow" />
            <div className="cluster-bubble" style={{ fontSize: `${Math.max(13, 16 - Math.floor(count / 20))}px` }}>
                {count}
            </div>
        </div>
    );
}
