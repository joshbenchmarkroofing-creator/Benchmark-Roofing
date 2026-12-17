import type { RoofColor } from "@/config/materials";

export const sidingOptions = [
  { id: "white", name: "White siding", wall: "#f1f1ee", line: "#dcdcd6", trim: "#ffffff" },
  { id: "greige", name: "Greige siding", wall: "#c9c1b3", line: "#b5ad9f", trim: "#f5f3ee" },
  { id: "sage", name: "Sage siding", wall: "#9aa596", line: "#869182", trim: "#f2f2ee" },
  { id: "charcoal", name: "Charcoal siding", wall: "#3b4045", line: "#33373c", trim: "#e9e9e6" },
] as const;
export type Siding = (typeof sidingOptions)[number];

/** Illustrated house elevation that re-colors the roof and siding. */
export function RoofVisualizer({ color, family, siding }: { color: RoofColor; family: "shingle" | "metal"; siding: Siding }) {
  const pid = `roof-${family}-${color.id}`;
  return (
    <svg viewBox="0 0 640 400" className="h-auto w-full" role="img" aria-label={`House preview with a ${color.name} ${family === "metal" ? "metal" : "shingle"} roof and ${siding.name.toLowerCase()}`}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d6dd" />
          <stop offset="1" stopColor="#eef1f2" />
        </linearGradient>
        <linearGradient id="ridge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7f949f" />
          <stop offset="1" stopColor="#a9b8bf" />
        </linearGradient>
        {family === "shingle" ? (
          <pattern id={pid} width="26" height="20" patternUnits="userSpaceOnUse">
            <rect width="26" height="20" fill={color.hex} />
            <rect y="8" width="26" height="2" fill={color.shade} />
            <rect y="18" width="26" height="2" fill={color.shade} />
            <rect x="6" y="0" width="1.5" height="8" fill={color.shade} />
            <rect x="19" y="10" width="1.5" height="8" fill={color.shade} />
            <rect x="12" y="2" width="5" height="4" fill="#fff" opacity="0.05" />
          </pattern>
        ) : (
          <pattern id={pid} width="22" height="40" patternUnits="userSpaceOnUse">
            <rect width="22" height="40" fill={color.hex} />
            <rect x="0" width="2.2" height="40" fill={color.shade} />
            <rect x="2.2" width="1.2" height="40" fill="#fff" opacity="0.18" />
          </pattern>
        )}
        <linearGradient id="roofShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
        <pattern id="siding" width="10" height="12" patternUnits="userSpaceOnUse">
          <rect width="10" height="12" fill={siding.wall} />
          <rect y="11" width="10" height="1" fill={siding.line} />
        </pattern>
      </defs>

      <rect width="640" height="400" fill="url(#sky)" />
      <path d="M0 250 L90 190 L170 225 L270 160 L380 215 L470 170 L560 210 L640 180 L640 400 L0 400Z" fill="url(#ridge)" opacity="0.7" />
      <path d="M0 290 L120 245 L230 275 L340 235 L460 270 L560 240 L640 262 L640 400 L0 400Z" fill="#6f8590" opacity="0.55" />
      <rect y="352" width="640" height="48" fill="#58705a" />
      <rect y="352" width="640" height="6" fill="#4b604d" />

      {/* Garage wing */}
      <rect x="440" y="250" width="150" height="104" fill="url(#siding)" />
      <polygon points="425,256 470,212 560,212 605,256" fill={`url(#${pid})`} />
      <polygon points="425,256 470,212 560,212 605,256" fill="url(#roofShade)" />
      <rect x="423" y="254" width="184" height="5" fill={siding.trim} />
      <rect x="462" y="280" width="106" height="74" rx="2" fill={siding.trim} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="466" y={284 + i * 17.5} width="98" height="14" fill="#d9dcdc" />
      ))}

      {/* Main house */}
      <rect x="80" y="196" width="370" height="158" fill="url(#siding)" />
      <polygon points="56,204 150,92 380,92 474,204" fill={`url(#${pid})`} />
      <polygon points="56,204 150,92 380,92 474,204" fill="url(#roofShade)" />
      <rect x="146" y="88" width="238" height="7" fill={color.shade} />
      <rect x="52" y="202" width="426" height="6" fill={siding.trim} />

      {/* Dormer */}
      <rect x="226" y="128" width="78" height="56" fill="url(#siding)" />
      <polygon points="214,134 265,98 316,134" fill={`url(#${pid})`} />
      <polygon points="214,134 265,98 316,134" fill="url(#roofShade)" />
      <rect x="244" y="142" width="42" height="34" fill="#2c3a44" stroke={siding.trim} strokeWidth="4" />

      {/* Chimney */}
      <rect x="342" y="66" width="30" height="50" fill="#8a5a44" />
      <rect x="338" y="62" width="38" height="8" fill="#6e4636" />

      {/* Windows + door */}
      {[106, 176, 336, 396].map((x) => (
        <g key={x}>
          <rect x={x} y="232" width="38" height="52" fill="#2c3a44" stroke={siding.trim} strokeWidth="4" />
          <rect x={x + 18} y="232" width="2" height="52" fill={siding.trim} />
        </g>
      ))}
      <rect x="244" y="252" width="44" height="102" fill="#1f2a30" stroke={siding.trim} strokeWidth="4" />
      <circle cx="279" cy="304" r="2.5" fill="#c9a36b" />
      <polygon points="222,248 266,224 310,248" fill={`url(#${pid})`} />
      <rect x="220" y="246" width="92" height="5" fill={siding.trim} />
      {/* Gutter line */}
      <rect x="52" y="208" width="426" height="3" fill={siding.trim} opacity="0.85" />
      {/* Shrubs */}
      <ellipse cx="120" cy="352" rx="46" ry="18" fill="#3f5a43" />
      <ellipse cx="400" cy="352" rx="40" ry="16" fill="#3f5a43" />
    </svg>
  );
}
