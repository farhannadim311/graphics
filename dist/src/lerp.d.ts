/**
 * Module src/lerp
 * Function for performing linear interpolation.
 */
/**
 * lerpStrong: perform linear interpolation between two numbers.
 *
 *
 * @param v0 starting value
 * @param v1 ending value
 * @param t  interpolation parameter
 * @returns  interpolated value
 * postcondtion: return value follows the formula for interpolation v0 + t(v1 - v0)
 */
declare function lerpStrong(v0: number, v1: number, t: number): number;
/**
 * PS1 instructions: both implementations are exported for PS1 testing purposes only.
 */
export declare const forTestingOnly: {
    lerpWeak: (v0: number, v1: number, t: number) => number;
    lerpStrong: (v0: number, v1: number, t: number) => number;
};
/**
 * lerp: perform linear interpolation between two numbers.
 * TODO: update this export to use lerpStrong once it is implemented.
 */
export declare const lerp: typeof lerpStrong;
export {};
//# sourceMappingURL=lerp.d.ts.map