import type { ProjectItem } from '../data/portfolioData';

interface ProjectSchematicProps {
  type: ProjectItem['schematicType'];
  compact?: boolean;
}

/**
 * Conceptual Engineering Architecture Schematics
 * Explicitly styled as technical diagrams — never fabricated screenshots of live products.
 */
export function ProjectSchematic({ type, compact = false }: ProjectSchematicProps) {
  const height = compact ? 220 : 280;

  if (type === 'heatguard') {
    return (
      <svg
        viewBox="0 0 600 280"
        style={{ width: '100%', height: `${height}px` }}
        role="img"
        aria-label="HeatGuard conceptual hardware architecture diagram"
      >
        <defs>
          <pattern id="hg-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(245,242,238,0.045)"
              strokeWidth="0.7"
            />
          </pattern>
          <radialGradient id="hg-glow" cx="50%" cy="50%" r="48%">
            <stop offset="0%" stopColor="rgba(229,9,20,0.22)" />
            <stop offset="100%" stopColor="rgba(5,5,5,0)" />
          </radialGradient>
        </defs>
        <rect width="600" height="280" fill="#08080a" />
        <rect width="600" height="280" fill="url(#hg-grid)" />
        <rect width="600" height="280" fill="url(#hg-glow)" />

        {/* Signal Lines */}
        <path
          d="M 150 75 L 250 140 M 150 140 L 250 140 M 150 205 L 250 140"
          stroke="#e50914"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.75"
        />
        <path
          d="M 350 140 L 450 102 M 350 140 L 450 178"
          stroke="#ff2020"
          strokeWidth="1.2"
          opacity="0.85"
        />

        {/* Sensor Nodes */}
        {[
          { y: 53, label: 'DHT22', sub: 'Ambient Temp / RH' },
          { y: 118, label: 'DS18B20', sub: 'Contact Thermal' },
          { y: 183, label: 'MPU6050', sub: '6-Axis IMU Motion' },
        ].map((node) => (
          <g key={node.label}>
            <rect
              x="28"
              y={node.y}
              width="124"
              height="44"
              rx="2"
              fill="#101014"
              stroke="rgba(245,242,238,0.2)"
            />
            <circle cx="42" cy={node.y + 22} r="3" fill="#ff2020" />
            <text
              x="54"
              y={node.y + 19}
              fill="#f5f2ee"
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
              fontWeight="600"
            >
              {node.label}
            </text>
            <text
              x="54"
              y={node.y + 33}
              fill="#8f8a86"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
            >
              {node.sub}
            </text>
          </g>
        ))}

        {/* Core MCU */}
        <rect
          x="248"
          y="96"
          width="104"
          height="88"
          rx="3"
          fill="#140709"
          stroke="#e50914"
          strokeWidth="1.5"
        />
        <text
          x="300"
          y="132"
          textAnchor="middle"
          fill="#ff2020"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.6"
        >
          EDGE MCU
        </text>
        <text
          x="300"
          y="151"
          textAnchor="middle"
          fill="#f5f2ee"
          fontFamily="Syne, sans-serif"
          fontSize="13"
          fontWeight="700"
        >
          ESP32-S3
        </text>
        <text
          x="300"
          y="167"
          textAnchor="middle"
          fill="#b3aeaa"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
        >
          MINI MODULE
        </text>

        {/* Alert Outputs */}
        {[
          { y: 80, label: 'VIBRATION', sub: 'Haptic Alert Motor' },
          { y: 156, label: 'LED ARRAY', sub: 'Visual Status Signal' },
        ].map((out) => (
          <g key={out.label}>
            <rect
              x="448"
              y={out.y}
              width="124"
              height="44"
              rx="2"
              fill="#101014"
              stroke="rgba(229,9,20,0.45)"
            />
            <text
              x="462"
              y={out.y + 19}
              fill="#f5f2ee"
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
              fontWeight="600"
            >
              {out.label}
            </text>
            <text
              x="462"
              y={out.y + 33}
              fill="#8f8a86"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
            >
              {out.sub}
            </text>
          </g>
        ))}

        {/* Label footer */}
        <text
          x="28"
          y="258"
          fill="#6e6a67"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.4"
        >
          CONCEPTUAL HARDWARE SCHEMATIC · NO FABRICATED SENSOR DATA
        </text>
      </svg>
    );
  }

  if (type === 'hrms') {
    return (
      <svg
        viewBox="0 0 600 280"
        style={{ width: '100%', height: `${height}px` }}
        role="img"
        aria-label="HRMS SaaS three-tier architecture diagram highlighting Team Leader module"
      >
        <defs>
          <pattern id="hrms-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(245,242,238,0.045)"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="600" height="280" fill="#08080a" />
        <rect width="600" height="280" fill="url(#hrms-grid)" />

        {/* Three Roles (Top Tier) */}
        {[
          { x: 34, title: 'ADMIN / HR', active: false, note: 'Broader Platform' },
          { x: 214, title: 'TEAM LEADER', active: true, note: 'OWNED CONTRIBUTION' },
          { x: 394, title: 'EMPLOYEE', active: false, note: 'Broader Platform' },
        ].map((role) => (
          <g key={role.title}>
            <rect
              x={role.x}
              y="34"
              width="172"
              height="58"
              rx="2"
              fill={role.active ? '#1a0709' : '#0f0f13'}
              stroke={role.active ? '#ff2020' : 'rgba(245,242,238,0.16)'}
              strokeWidth={role.active ? '1.6' : '1'}
            />
            <text
              x={role.x + 86}
              y="59"
              textAnchor="middle"
              fill={role.active ? '#f5f2ee' : '#8f8a86'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
              fontWeight="600"
            >
              {role.title}
            </text>
            <text
              x={role.x + 86}
              y="76"
              textAnchor="middle"
              fill={role.active ? '#ff5454' : '#5e5a57'}
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.2"
              letterSpacing="1"
            >
              {role.note}
            </text>
            <line
              x1={role.x + 86}
              y1="92"
              x2={role.x + 86}
              y2="120"
              stroke={role.active ? '#e50914' : 'rgba(245,242,238,0.18)'}
              strokeWidth="1.2"
            />
          </g>
        ))}

        {/* React + Spring Boot + Postgres Layers */}
        <rect
          x="34"
          y="120"
          width="532"
          height="46"
          rx="2"
          fill="#101014"
          stroke="rgba(229,9,20,0.4)"
        />
        <text
          x="52"
          y="147"
          fill="#f5f2ee"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
        >
          REACT FRONTEND  →  JAVA / SPRING BOOT REST API
        </text>
        <text
          x="548"
          y="147"
          textAnchor="end"
          fill="#ff4444"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1.2"
        >
          ISO 27001 · GDPR
        </text>

        <line
          x1="300"
          y1="166"
          x2="300"
          y2="188"
          stroke="#e50914"
          strokeWidth="1.2"
        />

        <rect
          x="130"
          y="188"
          width="340"
          height="44"
          rx="2"
          fill="#0d0d11"
          stroke="rgba(245,242,238,0.2)"
        />
        <text
          x="300"
          y="214"
          textAnchor="middle"
          fill="#f5f2ee"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
        >
          POSTGRESQL RELATIONAL DATABASE
        </text>

        <text
          x="34"
          y="258"
          fill="#6e6a67"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.4"
        >
          CONCEPTUAL ROLE ARCHITECTURE · TEAM LEADER MODULE SCOPE HIGHLIGHTED
        </text>
      </svg>
    );
  }

  if (type === 'lunar') {
    return (
      <svg
        viewBox="0 0 600 280"
        style={{ width: '100%', height: `${height}px` }}
        role="img"
        aria-label="Lunar Vision multi-modal optical image correspondence pipeline diagram"
      >
        <defs>
          <radialGradient id="lunar-orb" cx="76%" cy="32%" r="42%">
            <stop offset="0%" stopColor="rgba(245,242,238,0.16)" />
            <stop offset="55%" stopColor="rgba(229,9,20,0.08)" />
            <stop offset="100%" stopColor="rgba(5,5,5,0)" />
          </radialGradient>
        </defs>
        <rect width="600" height="280" fill="#08080a" />
        <rect width="600" height="280" fill="url(#lunar-orb)" />

        {/* Orbital ellipses */}
        <ellipse
          cx="300"
          cy="140"
          rx="240"
          ry="82"
          fill="none"
          stroke="rgba(245,242,238,0.08)"
          transform="rotate(-8 300 140)"
        />
        <ellipse
          cx="300"
          cy="140"
          rx="185"
          ry="58"
          fill="none"
          stroke="rgba(229,9,20,0.22)"
          strokeDasharray="3 5"
          transform="rotate(6 300 140)"
        />

        {/* Payload Column */}
        {[
          { y: 46, code: 'OHRC', res: '~0.25–0.32 m' },
          { y: 112, code: 'TMC-2', res: '5 m Stereo' },
          { y: 178, code: 'IIRS', res: '~80 m IR' },
        ].map((p) => (
          <g key={p.code}>
            <rect
              x="28"
              y={p.y}
              width="118"
              height="46"
              rx="2"
              fill="#0f0f13"
              stroke="rgba(245,242,238,0.22)"
            />
            <text
              x="87"
              y={p.y + 20}
              textAnchor="middle"
              fill="#f5f2ee"
              fontFamily="JetBrains Mono, monospace"
              fontSize="11.5"
              fontWeight="600"
            >
              {p.code}
            </text>
            <text
              x="87"
              y={p.y + 35}
              textAnchor="middle"
              fill="#8f8a86"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
            >
              {p.res}
            </text>
            <line
              x1="146"
              y1={p.y + 23}
              x2="210"
              y2="135"
              stroke="#e50914"
              strokeWidth="1"
              opacity="0.7"
            />
          </g>
        ))}

        {/* Matching Box */}
        <rect
          x="210"
          y="74"
          width="178"
          height="122"
          rx="2"
          fill="#150709"
          stroke="#e50914"
          strokeWidth="1.4"
        />
        <text
          x="299"
          y="98"
          textAnchor="middle"
          fill="#ff3c3c"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.6"
        >
          FEATURE MATCHING
        </text>
        {['SIFT / RootSIFT', 'LoFTR (Deep)', 'ORB · AKAZE'].map((m, i) => (
          <text
            key={m}
            x="299"
            y={126 + i * 22}
            textAnchor="middle"
            fill="#f5f2ee"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10.5"
          >
            {m}
          </text>
        ))}

        <line x1="388" y1="135" x2="432" y2="135" stroke="#ff2020" strokeWidth="1.3" />

        {/* Verification Box */}
        <rect
          x="432"
          y="94"
          width="140"
          height="82"
          rx="2"
          fill="#0f0f13"
          stroke="rgba(229,9,20,0.5)"
        />
        <text
          x="502"
          y="124"
          textAnchor="middle"
          fill="#f5f2ee"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fontWeight="600"
        >
          RANSAC /
        </text>
        <text
          x="502"
          y="141"
          textAnchor="middle"
          fill="#ff4a4a"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
          fontWeight="600"
        >
          USAC-MAGSAC
        </text>
        <text
          x="502"
          y="160"
          textAnchor="middle"
          fill="#8f8a86"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
        >
          Outlier Rejection
        </text>

        <text
          x="28"
          y="258"
          fill="#6e6a67"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          letterSpacing="1.4"
        >
          CHANDRAYAAN-2 PAYLOAD SPECS: ISSDC · RESEARCH PIPELINE OVERVIEW
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 220"
      style={{ width: '100%', height: `${height}px` }}
      role="img"
      aria-label="Repository verification pending blueprint"
    >
      <rect width="600" height="220" fill="#08080a" />
      <rect
        x="24"
        y="24"
        width="552"
        height="172"
        rx="2"
        fill="none"
        stroke="rgba(245,242,238,0.12)"
        strokeDasharray="6 6"
      />
      <text
        x="300"
        y="102"
        textAnchor="middle"
        fill="#f5f2ee"
        fontFamily="JetBrains Mono, monospace"
        fontSize="13"
        letterSpacing="2"
      >
        {type === 'java-ai' ? 'JAVA // RECOMMENDATION' : 'C // PERIODIC EXPLORER'}
      </text>
      <text
        x="300"
        y="130"
        textAnchor="middle"
        fill="#8f8a86"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
        letterSpacing="1.4"
      >
        AWAITING PUBLIC GITHUB REPOSITORY FOR VERIFIED SCHEMATIC
      </text>
    </svg>
  );
}
