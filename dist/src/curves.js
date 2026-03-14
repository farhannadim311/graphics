/**
 * Module src/curves
 * Functions for working with Bézier curves.
 */
/**
 * Find a point on a Bézier curve.
 *
 * TODO: you determine the detailed spec, which must be stronger than what is
 *       provided. In particular:
 *       - rename the `renameMe` parameter to something descriptive
 *       - weaken the statically-checked precondition on that parameter
 *       - determine and document the postcondition
 *       - do NOT weaken the exceptional-case postcondition
 *
 * See https://en.wikipedia.org/wiki/Bézier_curve for an explanation.
 *
 * @param controlPoints Bézier curve control points P_0 through P_n
 * @param renameMe      TODO: rename and document; weaken type from `0`
 * @returns             TODO: document the postcondition
 * @throws              Error if and only if controlPoints is empty
 */
export function bezierInterpolate(controlPoints, renameMe) {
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
 * TODO: you determine the detailed spec, which must be stronger than what is
 *       provided. In particular:
 *       - rename the `renameMe` parameter to something descriptive
 *       - weaken its statically-checked precondition using a union type
 *       - document the precondition (including the undefined case)
 *       - strengthen the postcondition
 *       - you may NOT add "throws" cases
 *
 * See https://en.wikipedia.org/wiki/Bézier_curve for an explanation.
 *
 * @param controlPoints Bézier curve control points P_0 through P_n, nonempty
 * @param easing        function mapping input ti, 0 <= ti <= 1, to applied
 *                      interpolation parameter in [0, 1]
 * @param renameMe      TODO: rename, document precondition, weaken static type
 *                      to include undefined
 * @returns             TODO: document the strengthened postcondition
 */
export function bezierPath(controlPoints, easing, renameMe) {
    // TODO: implement using bezierInterpolate as a helper
    throw new Error('Not implemented');
}
//# sourceMappingURL=curves.js.map