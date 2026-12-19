import React from 'react';

const CHART_COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#06b6d4'];

/**
 * Safe declarative SVG renderer for built-in CAT/XAT/GMAT Geometry, DILR, and Data Insights visuals.
 */
export const QuestionDiagram = ({ diagram }) => {
  if (!diagram || !diagram.type) return null;

  return (
    <figure className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/50 p-4 space-y-2">
      {diagram.title && (
        <figcaption className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {diagram.title}
        </figcaption>
      )}

      {diagram.type === 'cone-spheres' && (
        <svg
          viewBox="0 0 360 175"
          className="w-full max-w-md h-auto mx-auto"
          role="img"
          aria-label={diagram.title || 'Cone melted and recast into small spheres'}
        >
          {/* Solid Cone */}
          <polygon
            points="85,22 35,130 135,130"
            className="fill-indigo-500/15 stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="2"
          />
          <ellipse
            cx="85"
            cy="130"
            rx="50"
            ry="11"
            className="fill-indigo-500/20 stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="2"
          />
          <line
            x1="85"
            y1="22"
            x2="85"
            y2="130"
            stroke="#94a3b8"
            strokeDasharray="4 3"
            strokeWidth="1.5"
          />
          <line x1="85" y1="130" x2="135" y2="130" stroke="#ef4444" strokeWidth="1.5" />
          <text x="101" y="125" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-bold">
            R = 6
          </text>
          <text x="90" y="80" className="fill-slate-700 dark:fill-slate-200 text-[10px] font-bold">
            H = 12
          </text>
          <text x="48" y="160" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-bold">
            Solid Cone
          </text>

          {/* Recast Arrow */}
          <line x1="158" y1="84" x2="205" y2="84" stroke="#64748b" strokeWidth="2" />
          <polygon points="205,79 216,84 205,89" fill="#64748b" />
          <text x="164" y="75" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-bold">
            Recast
          </text>

          {/* Spheres Cluster */}
          {[
            { cx: 252, cy: 62 },
            { cx: 296, cy: 62 },
            { cx: 252, cy: 106 },
            { cx: 296, cy: 106 }
          ].map((c, idx) => (
            <g key={idx}>
              <circle
                cx={c.cx}
                cy={c.cy}
                r="16"
                className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="2"
              />
              <ellipse
                cx={c.cx}
                cy={c.cy}
                rx="16"
                ry="5"
                fill="none"
                className="stroke-emerald-500/50"
                strokeDasharray="2 2"
                strokeWidth="1"
              />
            </g>
          ))}
          <text
            x="275"
            y="138"
            textAnchor="middle"
            className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold"
          >
            r = 1.5 cm each
          </text>
          <text
            x="275"
            y="160"
            textAnchor="middle"
            className="fill-slate-600 dark:fill-slate-300 text-[11px] font-bold"
          >
            N Identical Spheres
          </text>
        </svg>
      )}

      {diagram.type === 'bar-chart' && Array.isArray(diagram.categories) && (
        <svg
          viewBox="0 0 380 185"
          className="w-full max-w-md h-auto mx-auto"
          role="img"
          aria-label={diagram.title || 'Grouped bar chart'}
        >
          {/* Y-axis baseline */}
          <line x1="42" y1="20" x2="42" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="42" y1="145" x2="360" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
          {[0, 30, 60, 90, 120].map((val) => {
            const y = 145 - (val / (diagram.maxValue || 120)) * 115;
            return (
              <g key={val}>
                <line
                  x1="38"
                  y1={y}
                  x2="355"
                  y2={y}
                  stroke="#cbd5e1"
                  strokeDasharray="3 3"
                  strokeOpacity="0.4"
                />
                <text x="12" y={y + 3} className="fill-slate-400 text-[9px] font-semibold">
                  {val}
                </text>
              </g>
            );
          })}

          {diagram.categories.map((cat, idx) => {
            const groupX = 58 + idx * 75;
            const maxVal = diagram.maxValue || 120;
            return (
              <g key={cat.label}>
                {cat.values.map((val, vIdx) => {
                  const barH = (val / maxVal) * 115;
                  const bx = groupX + vIdx * 24;
                  const by = 145 - barH;
                  return (
                    <g key={vIdx}>
                      <rect
                        x={bx}
                        y={by}
                        width="20"
                        height={barH}
                        rx="3"
                        fill={CHART_COLORS[vIdx % CHART_COLORS.length]}
                      />
                      <text
                        x={bx + 10}
                        y={by - 4}
                        textAnchor="middle"
                        className="fill-slate-700 dark:fill-slate-200 text-[9px] font-bold"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
                <text
                  x={groupX + 22}
                  y="162"
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold"
                >
                  {cat.label}
                </text>
              </g>
            );
          })}

          {/* Legend */}
          {(diagram.seriesNames || []).map((name, idx) => (
            <g key={name} transform={`translate(${120 + idx * 110}, 172)`}>
              <rect width="10" height="10" rx="2" fill={CHART_COLORS[idx % CHART_COLORS.length]} />
              <text
                x="14"
                y="9"
                className="fill-slate-600 dark:fill-slate-300 text-[10px] font-semibold"
              >
                {name}
              </text>
            </g>
          ))}
        </svg>
      )}

      {diagram.type === 'pie-chart' && Array.isArray(diagram.slices) && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <svg
            viewBox="0 0 160 160"
            className="w-36 h-36 shrink-0"
            role="img"
            aria-label={diagram.title || 'Portfolio allocation pie chart'}
          >
            {(() => {
              const cx = 80;
              const cy = 80;
              const r = 64;
              const cumulative = diagram.slices.reduce((acc, slice, idx) => {
                const prevEnd = idx === 0 ? -Math.PI / 2 : acc[idx - 1].end;
                const angle = (slice.percent / 100) * Math.PI * 2;
                acc.push({ start: prevEnd, end: prevEnd + angle, slice, idx });
                return acc;
              }, []);

              return cumulative.map(({ start, end, slice, idx }) => {
                const x1 = cx + r * Math.cos(start);
                const y1 = cy + r * Math.sin(start);
                const x2 = cx + r * Math.cos(end);
                const y2 = cy + r * Math.sin(end);
                const largeArc = end - start > Math.PI ? 1 : 0;
                const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                return (
                  <path
                    key={slice.label}
                    d={d}
                    fill={CHART_COLORS[idx % CHART_COLORS.length]}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                );
              });
            })()}
          </svg>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
            {diagram.slices.map((s, idx) => (
              <div key={s.label} className="flex items-center gap-1.5">
                <span
                  className="w-3 h-3 rounded-xs shrink-0"
                  style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                />
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {s.label}: {s.percent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {diagram.type === 'venn-3' && (
        <svg
          viewBox="0 0 320 185"
          className="w-full max-w-sm h-auto mx-auto"
          role="img"
          aria-label={diagram.title || 'Three-set Venn diagram'}
        >
          <rect
            x="12"
            y="10"
            width="296"
            height="165"
            rx="12"
            className="fill-white/60 dark:fill-slate-900/50 stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <circle
            cx="132"
            cy="72"
            r="44"
            className="fill-indigo-500/15 stroke-indigo-600 dark:stroke-indigo-400"
            strokeWidth="2"
          />
          <circle
            cx="188"
            cy="72"
            r="44"
            className="fill-emerald-500/15 stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="2"
          />
          <circle
            cx="160"
            cy="116"
            r="44"
            className="fill-amber-500/15 stroke-amber-600 dark:stroke-amber-400"
            strokeWidth="2"
          />
          <text
            x="82"
            y="34"
            textAnchor="middle"
            className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-bold"
          >
            {diagram.setALabel || 'Economist (65)'}
          </text>
          <text
            x="238"
            y="34"
            textAnchor="middle"
            className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold"
          >
            {diagram.setBLabel || 'Mint (55)'}
          </text>
          <text
            x="160"
            y="168"
            textAnchor="middle"
            className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold"
          >
            {diagram.setCLabel || 'Financial Times (45)'}
          </text>
          <text
            x="160"
            y="90"
            textAnchor="middle"
            className="fill-slate-900 dark:fill-white text-[10px] font-black"
          >
            Max r₃?
          </text>
          <text
            x="294"
            y="165"
            textAnchor="end"
            className="fill-slate-500 dark:fill-slate-400 text-[9px] font-bold"
          >
            {diagram.universalLabel || 'Total = 100'}
          </text>
        </svg>
      )}

      {diagram.type === 'network-graph' && (
        <svg
          viewBox="0 0 360 155"
          className="w-full max-w-md h-auto mx-auto"
          role="img"
          aria-label={diagram.title || 'Directed network graph'}
        >
          <defs>
            <marker
              id="net-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" />
            </marker>
          </defs>
          {/* Edges: P(45,78), Q(165,30), R(165,126), S(310,78) */}
          <line
            x1="65"
            y1="70"
            x2="145"
            y2="36"
            stroke="#6366f1"
            strokeWidth="2"
            markerEnd="url(#net-arrow)"
          />
          <text
            x="98"
            y="45"
            className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-black"
          >
            15
          </text>

          <line
            x1="65"
            y1="86"
            x2="145"
            y2="120"
            stroke="#6366f1"
            strokeWidth="2"
            markerEnd="url(#net-arrow)"
          />
          <text
            x="98"
            y="116"
            className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-black"
          >
            25
          </text>

          <line
            x1="165"
            y1="48"
            x2="165"
            y2="106"
            stroke="#10b981"
            strokeWidth="2"
            markerEnd="url(#net-arrow)"
          />
          <text
            x="173"
            y="80"
            className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-black"
          >
            8
          </text>

          <line
            x1="185"
            y1="36"
            x2="290"
            y2="70"
            stroke="#6366f1"
            strokeWidth="2"
            markerEnd="url(#net-arrow)"
          />
          <text
            x="242"
            y="45"
            className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-black"
          >
            30
          </text>

          <line
            x1="185"
            y1="120"
            x2="290"
            y2="86"
            stroke="#6366f1"
            strokeWidth="2"
            markerEnd="url(#net-arrow)"
          />
          <text
            x="242"
            y="116"
            className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-black"
          >
            12
          </text>

          {[
            { id: 'P', x: 45, y: 78 },
            { id: 'Q', x: 165, y: 30 },
            { id: 'R', x: 165, y: 126 },
            { id: 'S', x: 310, y: 78 }
          ].map((node) => (
            <g key={node.id}>
              <circle
                cx={node.x}
                cy={node.y}
                r="18"
                className="fill-white dark:fill-slate-900 stroke-indigo-600 dark:stroke-indigo-400"
                strokeWidth="2.5"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                className="fill-slate-900 dark:fill-white text-xs font-black"
              >
                {node.id}
              </text>
            </g>
          ))}
        </svg>
      )}

      {diagram.type === 'cube-grid' && (
        <svg
          viewBox="0 0 280 155"
          className="w-full max-w-xs h-auto mx-auto"
          role="img"
          aria-label={diagram.title || '4x4x4 painted cube'}
        >
          {/* 4x4 front face */}
          <g transform="translate(65, 36)">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 24}
                  y={r * 24}
                  width="24"
                  height="24"
                  className="fill-emerald-500/25 stroke-emerald-700 dark:stroke-emerald-400"
                  strokeWidth="1.5"
                />
              ))
            )}
            {/* Top isometric strips */}
            {[0, 1, 2, 3].map((c) => (
              <polygon
                key={`top-${c}`}
                points={`${c * 24},0 ${(c + 1) * 24},0 ${(c + 1) * 24 + 28},-22 ${c * 24 + 28},-22`}
                className="fill-emerald-400/30 stroke-emerald-700 dark:stroke-emerald-400"
                strokeWidth="1.5"
              />
            ))}
            {/* Right isometric strips */}
            {[0, 1, 2, 3].map((r) => (
              <polygon
                key={`right-${r}`}
                points={`96,${r * 24} 124,${r * 24 - 22} 124,${(r + 1) * 24 - 22} 96,${(r + 1) * 24}`}
                className="fill-emerald-600/30 stroke-emerald-700 dark:stroke-emerald-400"
                strokeWidth="1.5"
              />
            ))}
          </g>
          <text
            x="140"
            y="148"
            textAnchor="middle"
            className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold"
          >
            4 × 4 × 4 Painted Cube → 64 Unit Cubes
          </text>
        </svg>
      )}
    </figure>
  );
};
