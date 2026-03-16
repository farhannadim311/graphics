/**
 * Module src/curves
 * Functions for working with Bézier curves.
 */

/**
 * A point on the Cartesian plane.
 */
import {lerp} from './lerp.js'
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
    if(controlPoints.length === 0){
        throw new Error("Control point cannot be empty");
    }
    if(controlPoints.length === 1){
        return controlPoints[0];
    }
    else{
        let intermediate_control_points: Point[] = [];
        for(let i = 0; i < controlPoints.length -1; i++){
            let x = lerp(controlPoints[i].x , controlPoints[i + 1].x, t);
            let y = lerp(controlPoints[i].y, controlPoints[i + 1].y, t);
            let point: Point = {x,y};
            intermediate_control_points.push(point);
        }
        return bezierInterpolate(intermediate_control_points, t);
    }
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
    let resultPath: Point[] = [];
    if(t === undefined){
        t = [0, 0.2, 0.4, 0.6, 0.8 , 1.0];
    }
    for (const value of t){
        resultPath.push(bezierInterpolate(controlPoints, easing(value)));
    }
    return resultPath;

}
