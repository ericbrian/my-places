/** Neutral bubble showing how many places are grouped together; grows with the count. */
export function ClusterMarker({ count }: { count: number }) {
    const size = 34 + Math.min(count, 100) * 0.3;
    return (
        <div className="cluster" style={{ width: `${size}px`, height: `${size}px` }}>
            {count}
        </div>
    );
}
