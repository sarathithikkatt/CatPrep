import React, { useMemo, useState } from 'react';
import { TrendingUp } from 'lucide-react';

/**
 * Zero-dependency responsive SVG dual-line chart plotting chronological
 * Timed Score vs. Untimed Capability Score with shaded Panic Delta region.
 */
export const MockTrendChart = ({ mocks = [], currentExam }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const orderedMocks = useMemo(() => {
    return [...mocks].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  }, [mocks]);

  if (orderedMocks.length === 0) return null;

  const minFloor = currentExam?.scoringModel?.minScore ?? 0;
  const maxCeiling = currentExam?.scoringModel?.maxScore ?? 198;

  const scores = orderedMocks.flatMap((m) => [
    m.totalScore ?? 0,
    m.totalCapability ?? m.totalScore ?? 0
  ]);
  const rawMin = Math.min(...scores);
  const rawMax = Math.max(...scores, minFloor + 10);
  const yMin = Math.max(minFloor, Math.floor((rawMin - 5) / 10) * 10);
  const yMax = Math.min(maxCeiling, Math.ceil((rawMax + 10) / 10) * 10);
  const ySpan = Math.max(10, yMax - yMin);

  const width = 680;
  const height = 220;
  const padL = 46;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const getX = (idx) => {
    if (orderedMocks.length === 1) return padL + plotW / 2;
    return padL + (idx / (orderedMocks.length - 1)) * plotW;
  };

  const getY = (val) => {
    const norm = (val - yMin) / ySpan;
    return padT + plotH - norm * plotH;
  };

  const timedPoints = orderedMocks.map((m, i) => ({
    x: getX(i),
    y: getY(m.totalScore ?? 0),
    val: m.totalScore ?? 0
  }));

  const capPoints = orderedMocks.map((m, i) => ({
    x: getX(i),
    y: getY(m.totalCapability ?? m.totalScore ?? 0),
    val: m.totalCapability ?? m.totalScore ?? 0
  }));

  const timedPolyline = timedPoints.map((p) => `${p.x},${p.y}`).join(' ');
  const capPolyline = capPoints.map((p) => `${p.x},${p.y}`).join(' ');

  // Polygon shading the gap between Untimed Capability (top) and Timed Score (bottom)
  const areaPolygon =
    orderedMocks.length >= 2
      ? [...capPoints, ...[...timedPoints].reverse()].map((p) => `${p.x},${p.y}`).join(' ')
      : '';

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    val: Math.round(yMin + t * ySpan),
    y: padT + plotH - t * plotH
  }));

  const activeMock =
    hoveredIdx !== null ? orderedMocks[hoveredIdx] : orderedMocks[orderedMocks.length - 1];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Timed Score vs. Untimed Capability Trendline
            </h2>
            <p className="text-xs text-slate-400">
              Shaded gap shows your Panic Delta shrinking across mocks
            </p>
          </div>
        </div>

        {/* Legend & Hover Readout */}
        <div className="flex items-center gap-4 text-xs flex-wrap">
          <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400">
            <span className="w-3 h-0.5 bg-indigo-500 inline-block" />
            Timed Score
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="w-3 h-0.5 bg-emerald-500 inline-block border-t border-dashed" />
            Capability Score
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
            <span className="w-3 h-3 rounded-xs bg-amber-400/25 border border-amber-400/60 inline-block" />
            Panic Delta
          </span>
        </div>
      </div>

      {/* SVG Dual-Line Chart */}
      <div className="w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto"
          role="img"
          aria-label="Mock Score Trendlines"
        >
          <defs>
            <linearGradient id="panicDeltaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines & Y Labels */}
          {yTicks.map((tick, idx) => (
            <g key={idx}>
              <line
                x1={padL}
                y1={tick.y}
                x2={width - padR}
                y2={tick.y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeDasharray="3 3"
              />
              <text
                x={padL - 8}
                y={tick.y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[10px] font-semibold"
              >
                {tick.val}
              </text>
            </g>
          ))}

          {/* Shaded Panic Delta Region */}
          {areaPolygon && <polygon points={areaPolygon} fill="url(#panicDeltaGrad)" />}

          {/* Capability Trendline */}
          {orderedMocks.length >= 2 && (
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              points={capPolyline}
            />
          )}

          {/* Timed Score Trendline */}
          {orderedMocks.length >= 2 && (
            <polyline fill="none" stroke="#6366f1" strokeWidth="3" points={timedPolyline} />
          )}

          {/* Data Point Markers & X Axis Labels */}
          {orderedMocks.map((m, i) => {
            const tp = timedPoints[i];
            const cp = capPoints[i];
            const isHovered = hoveredIdx === i;

            return (
              <g
                key={m.id || i}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <line
                  x1={tp.x}
                  y1={cp.y}
                  x2={tp.x}
                  y2={tp.y}
                  stroke="#f59e0b"
                  strokeWidth={isHovered ? '2.5' : '1.5'}
                  strokeOpacity="0.7"
                />
                <circle
                  cx={cp.x}
                  cy={cp.y}
                  r={isHovered ? 5.5 : 4}
                  fill="#10b981"
                  stroke="#fff"
                  strokeWidth="1.5"
                >
                  <title>{`${m.name}: Capability ${cp.val}`}</title>
                </circle>
                <circle
                  cx={tp.x}
                  cy={tp.y}
                  r={isHovered ? 6 : 4.5}
                  fill="#6366f1"
                  stroke="#fff"
                  strokeWidth="1.5"
                >
                  <title>{`${m.name}: Timed ${tp.val}`}</title>
                </circle>
                <text
                  x={tp.x}
                  y={height - 10}
                  textAnchor={
                    orderedMocks.length > 1
                      ? i === 0
                        ? 'start'
                        : i === orderedMocks.length - 1
                          ? 'end'
                          : 'middle'
                      : 'middle'
                  }
                  className="fill-slate-400 text-[10px] font-semibold"
                >
                  {(m.name || `Mock ${i + 1}`).slice(0, 12)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected / Latest Mock Summary Bar */}
      {activeMock && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
          <span className="font-bold text-slate-700 dark:text-slate-200">
            {activeMock.name} ({activeMock.date})
          </span>
          <div className="flex items-center gap-4 tabular-nums">
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">
              Timed: {activeMock.totalScore}
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              Capability: {activeMock.totalCapability}
            </span>
            <span className="text-amber-600 dark:text-amber-400 font-bold">
              Panic Delta: -{activeMock.panicDelta}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
