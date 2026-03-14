/**
 * Module lib/animate
 * Very simple animation library.
 */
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
export declare const framerate: 24;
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
export declare function animateToFile(frames: Animation, filename: string): void;
//# sourceMappingURL=animate.d.ts.map