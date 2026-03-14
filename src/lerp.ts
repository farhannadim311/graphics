/**
 * Module src/lerp
 * Function for performing linear interpolation.
 */

/**
 * lerpWeak: perform linear interpolation between two numbers.
 * 
 *
 * @param v0 starting value, v0 >= 0 and v0 <= 255, integer values only
 * @param v1 ending value v1 >=0 and v1 <= 255, integer values only
 * @param t  interpolation parameter 0 <= t <= 1
 * @returns  interpolated value where the formula for interpolation is v0 + t(v1 - v0)
 */
function lerpWeak(v0: number, v1: number, t: number): number {
    return v0 + t * (v1 - v0);
}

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
function lerpStrong(v0: number, v1: number, t: number): number {
    return v0 + t * (v1 - v0);
}

/**
 * PS1 instructions: both implementations are exported for PS1 testing purposes only.
 */
export const forTestingOnly: {
    lerpWeak: (v0: number, v1: number, t: number) => number;
    lerpStrong: (v0: number, v1: number, t: number) => number;
} = { lerpWeak, lerpStrong };

/**
 * lerp: perform linear interpolation between two numbers.
 * TODO: update this export to use lerpStrong once it is implemented.
 */
export const lerp = lerpStrong;

// lerpStrong and lerpWeak will effectively have the same behavior for the
// implementation as the code remains the same, however since the spec for
// lerpStrong is stronger it will be tested on inputs that were not tested for
// the previous implementation and moreover it will have a deterministic value
// for inputs that weren't valid inputs in lerpWeak.
// If an implementation satisfies lerpStrong it automatically satisfies lerpWeak,
// but the vice versa is not true.
// Therefore, lerpStrong is a subset of implementations of lerpWeak and clients
// can expect the same behavior in lerpStrong for the same set of inputs of
// lerpWeak, but the vice versa will not hold true.