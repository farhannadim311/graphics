/**
 * Module src/curves
 * Functions for working with Bézier curves.
 */

/**
 * A point on the Cartesian plane.
 */
export type Point = { x: number; y: number };

/**
 * Find a point on a Bézier curve.
 *
 * 
 *
 * See https://en.wikipedia.org/wiki/Bézier_curve for an explanation.
 *
 * @param controlPoints Bézier curve control points P_0 through P_n
 * @param t             parameter for the curve t is [0, 1]
 * @returns             returns the final point which lies on the berzier curve after repeated interpolation, an example at the boundrary case would be at t=0, we get 
 *                      controlPoints[0] and at t = 1, we would get the last element for that
 * @throws              Error if and only if controlPoints is empty
 */
export function bezierInterpolate(controlPoints: Point[], t: number): Point {
    // TODO: implement (hint: De Casteljau's algorithm is a natural recursive approach)
    throw new Error('Not implemented');
}

/**
 * Given a Bézier curve and an easing function, produce a sequence of points
 * suitable for animating the eased movement along the curve.
 *
 * The easing function must satisfy:
 *   - easing(0) = 0 and easing(1) = 1, so that the interpolation goes from P_0 to P_n
 *   - easing(t) is always in [0, 1], so that the interpolation stays on the curve
 *
 *
 * 
 * See https://en.wikipedia.org/wiki/Bézier_curve for an explanation.
 *
 * @param controlPoints Bézier curve control points P_0 through P_n, nonempty
 * @param easing        function mapping input ti, 0 <= ti <= 1, to applied
 *                      interpolation parameter in [0, 1]
 * @param t             t is an array of numbers of length > 0 and all numbers between 0 and 1
 * @returns             a path array of points of length t showing the path berzier curve takes across all the t's, if t is undefined, we will use linearly spaced points of length 5 as default
 *                      
 */
export function bezierPath(
    controlPoints: Point[],
    easing: (ti: number) => number,
    t: number[] | undefined,
): Point[] {
    // TODO: implement using bezierInterpolate as a helper
    throw new Error('Not implemented');
}
