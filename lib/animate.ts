/**
 * Module lib/animate
 * Very simple animation library.
 */

import fs from 'node:fs';
import type { Color } from '../src/colors.js';
import type { Point } from '../src/curves.js';

/** A single-color polyline. */
export type Polyline = {
    color: Color;
    points: Point[];
};

/** A collection of polylines (one animation frame). */
export type Frame = Polyline[];

/** A sequence of frames. */
export type Animation = Frame[];

/** Framerate for animateToFile. */
export const framerate: 24 = 24;

/**
 * Animate a sequence of frames in a loop at 24 frames per second, where each
 * frame is a collection of polylines in specified colors. Writes the result as
 * an SVG to the given file.
 *
 * Each frame in the input appears for 1/24th of a second.
 * Each polyline is drawn with line segments connecting adjacent pairs of points
 * in its `points` array, in its RGB `color` (a [r,g,b] tuple, 0 <= r,g,b <= 255).
 *
 * @param frames   sequence of frames; each frame is a collection of polylines
 * @param filename output filename, e.g. "example.html"
 */
export function animateToFile(frames: Animation, filename: string): void {
    if (frames.length === 0) {
        fs.writeFileSync(filename, '<html><body><p>No frames.</p></body></html>');
        return;
    }

    // Determine bounding box across all frames
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const frame of frames) {
        for (const polyline of frame) {
            for (const pt of polyline.points) {
                if (pt.x < minX) minX = pt.x;
                if (pt.y < minY) minY = pt.y;
                if (pt.x > maxX) maxX = pt.x;
                if (pt.y > maxY) maxY = pt.y;
            }
        }
    }

    const padding = 20;
    const width = Math.max(maxX - minX, 1) + padding * 2;
    const height = Math.max(maxY - minY, 1) + padding * 2;

    // Flip y so that positive y is upward (SVG y increases downward)
    const tx = (x: number): number => x - minX + padding;
    const ty = (y: number): number => height - (y - minY + padding);

    const durationMs = (frames.length / framerate) * 1000;

    // Build one <g> per frame, shown via CSS animation keyframes
    const frameGroups = frames.map((frame, i) => {
        const polylines = frame.map(pl => {
            const [r, g, b] = pl.color;
            const stroke = `rgb(${r},${g},${b})`;
            if (pl.points.length === 0) return '';
            if (pl.points.length === 1) {
                const cx = tx(pl.points[0]!.x);
                const cy = ty(pl.points[0]!.y);
                return `<circle cx="${cx}" cy="${cy}" r="3" fill="${stroke}" />`;
            }
            const d = pl.points
                .map((pt, idx) => `${idx === 0 ? 'M' : 'L'}${tx(pt.x)},${ty(pt.y)}`)
                .join(' ');
            return `<path d="${d}" stroke="${stroke}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
        }).join('\n        ');

        return `<g class="frame" id="frame${i}">\n        ${polylines}\n      </g>`;
    }).join('\n      ');

    // CSS animation: each frame is visible for exactly 1/framerate of the total duration
    const totalFrames = frames.length;
    const pctPerFrame = 100 / totalFrames;

    // Build keyframes: each frame fades in at its slot and out immediately after
    const keyframeRules = frames.map((_, i) => {
        const start = (i / totalFrames * 100).toFixed(4);
        const end = ((i + 1) / totalFrames * 100).toFixed(4);
        return `
      #frame${i} { animation: show${i} ${durationMs}ms steps(1, end) infinite; }
      @keyframes show${i} {
        0%       { opacity: 0; }
        ${start}% { opacity: 1; }
        ${end}%  { opacity: 0; }
        100%     { opacity: 0; }
      }`;
    }).join('\n');

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Animation</title>
  <style>
    body { background: #1a1a2e; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
    svg  { background: #16213e; border-radius: 8px; box-shadow: 0 4px 24px #0004; }
    .frame { opacity: 0; }
    ${keyframeRules}
  </style>
</head>
<body>
  <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    ${frameGroups}
  </svg>
</body>
</html>`;

    fs.writeFileSync(filename, html);
    console.log(`Wrote animation (${frames.length} frames @ ${framerate}fps) to ${filename}`);
}
