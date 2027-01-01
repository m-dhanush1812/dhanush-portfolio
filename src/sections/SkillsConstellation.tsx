import { useEffect, useMemo, useRef, useState } from 'react';
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  type SkillCategory,
  type SkillNode,
} from '../data/portfolioData';
import { prefersReducedMotion } from '../utils/motion';
import { soundEngine } from '../utils/soundEngine';
import './SkillsConstellation.css';

interface ProjectedNode {
  skill: SkillNode;
  x: number;
  y: number;
  z: number;
  scale: number;
  visible: boolean;
}

const TIER_COLORS: Record<SkillNode['tier'], string> = {
  'Project Experience': '#ff2020',
  'Working Knowledge': '#f5f2ee',
  'Familiar With': '#e5a96b',
  'Currently Learning': '#b983ff',
};

export function SkillsConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [category, setCategory] = useState<SkillCategory>('All');
  const [selectedId, setSelectedId] = useState<string>('python');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const rotationRef = useRef({ rx: 0.22, ry: 0.4, dragX: 0, dragY: 0, dragging: false });
  const projectedRef = useRef<ProjectedNode[]>([]);

  const filteredSkills = useMemo(
    () =>
      category === 'All'
        ? SKILLS_DATA
        : SKILLS_DATA.filter((s) => s.category === category),
    [category]
  );

  const selectedSkill = useMemo(
    () =>
      SKILLS_DATA.find((s) => s.id === (hoveredId || selectedId)) || SKILLS_DATA[0],
    [hoveredId, selectedId]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.41;

      ctx.clearRect(0, 0, w, h);

      // Auto-orbit gently when not dragging
      if (!rotationRef.current.dragging && !reduced) {
        rotationRef.current.ry += 0.0028;
      }

      const { rx, ry } = rotationRef.current;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      // Subtle celestial rings
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 242, 238, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.15, radius * 0.42, -0.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(229, 9, 20, 0.14)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 0.92, radius * 0.92, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const activeFocus = hoveredId || selectedId;
      const visibleIds = new Set(filteredSkills.map((s) => s.id));

      // Project all 3D skill points
      const projected: ProjectedNode[] = SKILLS_DATA.map((skill) => {
        const [x0, y0, z0] = skill.coords;
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const fov = 2.6;
        const scale = fov / (fov + z2 + 0.6);
        return {
          skill,
          x: cx + x1 * radius * scale,
          y: cy + y2 * radius * scale,
          z: z2,
          scale,
          visible: visibleIds.has(skill.id),
        };
      });

      projectedRef.current = projected;
      const byId = new Map(projected.map((p) => [p.skill.id, p]));

      // Draw constellation edges
      SKILLS_DATA.forEach((skill) => {
        const a = byId.get(skill.id);
        if (!a) return;
        skill.connections.forEach((targetId) => {
          const b = byId.get(targetId);
          if (!b) return;
          if (skill.id > targetId) return;

          const edgeHighlighted =
            activeFocus === skill.id || activeFocus === targetId;
          const bothVisible = a.visible && b.visible;

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          if (edgeHighlighted) {
            ctx.strokeStyle = 'rgba(255, 32, 32, 0.72)';
            ctx.lineWidth = 1.4;
          } else if (bothVisible) {
            ctx.strokeStyle = 'rgba(245, 242, 238, 0.12)';
            ctx.lineWidth = 0.8;
          } else {
            ctx.strokeStyle = 'rgba(245, 242, 238, 0.03)';
            ctx.lineWidth = 0.5;
          }
          ctx.stroke();
        });
      });

      // Sort back-to-front
      const sorted = [...projected].sort((a, b) => b.z - a.z);

      sorted.forEach((p) => {
        const isActive = p.skill.id === activeFocus;
        const isNeighbor =
          SKILLS_DATA.find((s) => s.id === activeFocus)?.connections.includes(
            p.skill.id
          ) ?? false;

        const baseColor = TIER_COLORS[p.skill.tier];
        const alpha = p.visible
          ? isActive
            ? 1
            : isNeighbor
            ? 0.92
            : Math.max(0.28, p.scale * 0.78)
          : 0.1;

        ctx.save();
        ctx.globalAlpha = alpha;

        // Halo for active / neighbor node
        if (isActive) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 26);
          grad.addColorStop(0, 'rgba(255, 32, 32, 0.55)');
          grad.addColorStop(1, 'rgba(255, 32, 32, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 26, 0, Math.PI * 2);
          ctx.fill();
        }

        // Core dot
        ctx.fillStyle = isActive ? '#ff2020' : baseColor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, isActive ? 5.8 : p.scale * 3.8, 0, Math.PI * 2);
        ctx.fill();

        // Crisp label
        ctx.font = `${isActive ? '600' : '400'} ${Math.round(
          10.5 * Math.min(1.18, p.scale + 0.18)
        )}px "JetBrains Mono", monospace`;
        ctx.fillStyle = isActive
          ? '#f5f2ee'
          : isNeighbor
          ? '#e5e0dc'
          : 'rgba(195, 190, 185, 0.85)';
        ctx.fillText(p.skill.name, p.x + 10, p.y + 4);
        ctx.restore();
      });

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [filteredSkills, selectedId, hoveredId]);

  const findNearestNode = (clientX: number, clientY: number): SkillNode | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    let best: { node: ProjectedNode; dist: number } | null = null;
    for (const p of projectedRef.current) {
      if (!p.visible) continue;
      const dist = Math.hypot(p.x - x, p.y - y);
      if (dist < 28 && (!best || dist < best.dist)) {
        best = { node: p, dist };
      }
    }
    return best?.node.skill ?? null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    rotationRef.current.dragging = true;
    rotationRef.current.dragX = e.clientX;
    rotationRef.current.dragY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (rotationRef.current.dragging) {
      const dx = e.clientX - rotationRef.current.dragX;
      const dy = e.clientY - rotationRef.current.dragY;
      rotationRef.current.ry += dx * 0.008;
      rotationRef.current.rx = Math.max(
        -0.95,
        Math.min(0.95, rotationRef.current.rx + dy * 0.007)
      );
      rotationRef.current.dragX = e.clientX;
      rotationRef.current.dragY = e.clientY;
      return;
    }

    const hit = findNearestNode(e.clientX, e.clientY);
    setHoveredId(hit ? hit.id : null);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    rotationRef.current.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const hit = findNearestNode(e.clientX, e.clientY);
    if (hit) {
      soundEngine.playTick(560);
      setSelectedId(hit.id);
    }
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header reveal-up">
          <span className="section-eyebrow">03 / Technical Arsenal</span>
          <h2 className="section-title">
            Interactive <em>constellation</em> of skills.
          </h2>
          <p className="section-subtitle">
            Every technology listed below reflects documented project exposure, internship
            context, or active learning — organized honestly by proficiency tier instead of
            arbitrary percentages. Drag the constellation or select any node to inspect its
            evidence.
          </p>
        </div>

        {/* Category Filters */}
        <div className="skills-filters reveal-up" role="tablist" aria-label="Filter skills by category">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`filter-pill ${category === cat ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.playTick(430);
                setCategory(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Constellation + Inspector Panel */}
        <div className="skills-stage reveal-up">
          <div className="constellation-frame panel" data-cursor="DRAG">
            <div className="constellation-hud">
              <span>DRAG TO ROTATE · CLICK NODE</span>
              <span>{filteredSkills.length} NODES</span>
            </div>

            <canvas
              ref={canvasRef}
              className="constellation-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={() => {
                rotationRef.current.dragging = false;
                setHoveredId(null);
              }}
              onClick={handleClick}
              aria-label="Interactive 3D technology constellation. Use the skill list below for keyboard navigation."
            />

            <div className="constellation-legend">
              {(Object.keys(TIER_COLORS) as SkillNode['tier'][]).map((tier) => (
                <span className="legend-item" key={tier}>
                  <i style={{ background: TIER_COLORS[tier] }} />
                  {tier}
                </span>
              ))}
            </div>
          </div>

          {/* Active Node Dossier */}
          <aside className="skill-dossier panel" aria-live="polite">
            <div className="dossier-top">
              <span className="dossier-category">{selectedSkill.category}</span>
              <span
                className="dossier-tier"
                style={{
                  borderColor: `${TIER_COLORS[selectedSkill.tier]}66`,
                  color: TIER_COLORS[selectedSkill.tier],
                }}
              >
                {selectedSkill.tier}
              </span>
            </div>

            <h3 className="dossier-title">{selectedSkill.name}</h3>
            <p className="dossier-summary">{selectedSkill.summary}</p>

            <div className="dossier-block">
              <span className="dossier-label">Related Work</span>
              <div className="dossier-tags">
                {selectedSkill.relatedProjects.map((proj) => (
                  <span className="tech-tag" key={proj}>
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            <div className="dossier-block">
              <span className="dossier-label">Evidence Context</span>
              <p className="dossier-evidence">{selectedSkill.evidence}</p>
            </div>
          </aside>
        </div>

        {/* Accessible Keyboard-Navigable Skill Matrix */}
        <div className="skills-chip-rail reveal-up" aria-label="All matching technologies">
          {filteredSkills.map((skill) => (
            <button
              key={skill.id}
              type="button"
              className={`skill-node-chip ${selectedSkill.id === skill.id ? 'is-active' : ''}`}
              onClick={() => {
                soundEngine.playTick(510);
                setSelectedId(skill.id);
              }}
            >
              <span
                className="chip-dot"
                style={{ background: TIER_COLORS[skill.tier] }}
              />
              <span>{skill.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
