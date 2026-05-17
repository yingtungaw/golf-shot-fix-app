interface BallFlightIconProps {
  shot: string;
  size?: number;
  className?: string;
}

export function BallFlightIcon({ shot, size = 56, className = "" }: BallFlightIconProps) {
  const uid = `bf-${shot}`;
  const arrowId = `${uid}-arr`;

  const Defs = ({ color }: { color: string }) => (
    <defs>
      <marker
        id={arrowId}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="4"
        markerHeight="4"
        orient="auto"
      >
        <path d="M 0 1 L 9 5 L 0 9 Z" fill={color} />
      </marker>
    </defs>
  );

  const url = `url(#${arrowId})`;
  const w = size;
  const h = Math.round(size * (32 / 56));

  // Top-down view: x=left(start) → right(end), y=16 is target line
  // y < 16 = left of target, y > 16 = right of target (RH golfer)
  switch (shot) {
    case "slice": {
      const c = "#dc2626";
      return (
        <svg viewBox="0 0 56 32" width={w} height={h} className={className} fill="none" aria-label="Slice: curves right">
          <Defs color={c} />
          {/* Target line (dashed) */}
          <line x1="8" y1="16" x2="50" y2="16" stroke={c} strokeWidth="1" strokeDasharray="3,2" opacity="0.35" />
          {/* Ball at start */}
          <circle cx="8" cy="16" r="3" fill={c} />
          {/* Dramatic curve right */}
          <path d="M 8,16 C 20,16 34,20 50,30" stroke={c} strokeWidth="2.5" strokeLinecap="round" markerEnd={url} />
          <text x="28" y="10" textAnchor="middle" fontSize="5" fill={c} opacity="0.6" fontFamily="sans-serif">top view</text>
        </svg>
      );
    }
    case "hook": {
      const c = "#dc2626";
      return (
        <svg viewBox="0 0 56 32" width={w} height={h} className={className} fill="none" aria-label="Hook: curves left">
          <Defs color={c} />
          <line x1="8" y1="16" x2="50" y2="16" stroke={c} strokeWidth="1" strokeDasharray="3,2" opacity="0.35" />
          <circle cx="8" cy="16" r="3" fill={c} />
          {/* Dramatic curve left */}
          <path d="M 8,16 C 20,16 34,12 50,2" stroke={c} strokeWidth="2.5" strokeLinecap="round" markerEnd={url} />
          <text x="28" y="31" textAnchor="middle" fontSize="5" fill={c} opacity="0.6" fontFamily="sans-serif">top view</text>
        </svg>
      );
    }
    case "fade": {
      const c = "#2563eb";
      return (
        <svg viewBox="0 0 56 32" width={w} height={h} className={className} fill="none" aria-label="Fade: gentle right curve">
          <Defs color={c} />
          <line x1="8" y1="16" x2="50" y2="16" stroke={c} strokeWidth="1" strokeDasharray="3,2" opacity="0.35" />
          {/* Ball starts slightly left of target */}
          <circle cx="8" cy="13" r="3" fill={c} />
          {/* Gentle curve rightward */}
          <path d="M 8,13 C 22,13 37,15 50,21" stroke={c} strokeWidth="2.5" strokeLinecap="round" markerEnd={url} />
          <text x="28" y="31" textAnchor="middle" fontSize="5" fill={c} opacity="0.6" fontFamily="sans-serif">top view</text>
        </svg>
      );
    }
    case "draw": {
      const c = "#2563eb";
      return (
        <svg viewBox="0 0 56 32" width={w} height={h} className={className} fill="none" aria-label="Draw: gentle left curve">
          <Defs color={c} />
          <line x1="8" y1="16" x2="50" y2="16" stroke={c} strokeWidth="1" strokeDasharray="3,2" opacity="0.35" />
          {/* Ball starts slightly right of target */}
          <circle cx="8" cy="19" r="3" fill={c} />
          {/* Gentle curve leftward */}
          <path d="M 8,19 C 22,19 37,17 50,11" stroke={c} strokeWidth="2.5" strokeLinecap="round" markerEnd={url} />
          <text x="28" y="10" textAnchor="middle" fontSize="5" fill={c} opacity="0.6" fontFamily="sans-serif">top view</text>
        </svg>
      );
    }
    case "fat": {
      const c = "#b45309";
      // Side view: club hits ground BEFORE the ball
      return (
        <svg viewBox="0 0 56 32" width={w} height={h} className={className} fill="none" aria-label="Fat shot: ground before ball">
          {/* Ground */}
          <line x1="4" y1="26" x2="52" y2="26" stroke={c} strokeWidth="2" opacity="0.4" />
          {/* Grass tufts */}
          {[10, 18, 30, 42, 50].map((x) => (
            <line key={x} x1={x} y1="26" x2={x} y2="29" stroke={c} strokeWidth="1" opacity="0.3" />
          ))}
          {/* Ball (right side, hasn't been hit yet) */}
          <circle cx="38" cy="22" r="4" stroke={c} strokeWidth="2" fill="white" />
          {/* Club arc coming down, hitting GROUND at x=22 (before ball at x=38) */}
          <path d="M 6,2 Q 14,12 22,26" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
          {/* Impact X at ground before ball */}
          <line x1="19" y1="23" x2="25" y2="29" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <line x1="25" y1="23" x2="19" y2="29" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          {/* Dirt/turf spray */}
          <line x1="22" y1="26" x2="17" y2="20" stroke={c} strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
          <line x1="23" y1="26" x2="20" y2="19" stroke={c} strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
          <text x="28" y="10" textAnchor="middle" fontSize="5" fill={c} opacity="0.6" fontFamily="sans-serif">side view</text>
        </svg>
      );
    }
    case "thin": {
      const c = "#b45309";
      // Side view: leading edge strikes at ball's equator (too high)
      return (
        <svg viewBox="0 0 56 32" width={w} height={h} className={className} fill="none" aria-label="Thin shot: club hits ball equator">
          {/* Ground */}
          <line x1="4" y1="27" x2="52" y2="27" stroke={c} strokeWidth="2" opacity="0.4" />
          {/* Ball: center at y=23, radius=4, bottom touches y=27 */}
          <circle cx="30" cy="23" r="4" stroke={c} strokeWidth="2" fill="white" />
          {/* Equator dashes on ball */}
          <line x1="26" y1="23" x2="34" y2="23" stroke={c} strokeWidth="1" strokeDasharray="2,1.5" opacity="0.55" />
          {/* Club coming in at equator height (y=23) instead of going down to ground */}
          <path d="M 4,23 L 26,23" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
          {/* Arrowhead */}
          <polygon points="22,21.2 27,23 22,24.8" fill={c} />
          {/* Ideal path (dashed): should go down to y=27 */}
          <path d="M 4,27 L 26,27" stroke={c} strokeWidth="1" strokeDasharray="3,2" opacity="0.45" />
          <circle cx="5" cy="23" r="2" fill={c} opacity="0.6" />
          <text x="44" y="20" textAnchor="middle" fontSize="5" fill={c} opacity="0.6" fontFamily="sans-serif">side view</text>
        </svg>
      );
    }
    case "push": {
      const c = "#7c3aed";
      return (
        <svg viewBox="0 0 56 32" width={w} height={h} className={className} fill="none" aria-label="Push: straight right of target">
          <Defs color={c} />
          <line x1="8" y1="16" x2="50" y2="16" stroke={c} strokeWidth="1" strokeDasharray="3,2" opacity="0.35" />
          <circle cx="8" cy="16" r="3" fill={c} />
          {/* Straight line to the right of target (no curve) */}
          <line x1="8" y1="16" x2="48" y2="27" stroke={c} strokeWidth="2.5" strokeLinecap="round" markerEnd={url} />
          <text x="28" y="10" textAnchor="middle" fontSize="5" fill={c} opacity="0.6" fontFamily="sans-serif">top view</text>
        </svg>
      );
    }
    case "pull": {
      const c = "#7c3aed";
      return (
        <svg viewBox="0 0 56 32" width={w} height={h} className={className} fill="none" aria-label="Pull: straight left of target">
          <Defs color={c} />
          <line x1="8" y1="16" x2="50" y2="16" stroke={c} strokeWidth="1" strokeDasharray="3,2" opacity="0.35" />
          <circle cx="8" cy="16" r="3" fill={c} />
          {/* Straight line to the left of target (no curve) */}
          <line x1="8" y1="16" x2="48" y2="5" stroke={c} strokeWidth="2.5" strokeLinecap="round" markerEnd={url} />
          <text x="28" y="31" textAnchor="middle" fontSize="5" fill={c} opacity="0.6" fontFamily="sans-serif">top view</text>
        </svg>
      );
    }
    default:
      return null;
  }
}
