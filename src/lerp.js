"use strict";
/**
 * Module src/lerp
 * Function for performing linear interpolation.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.lerp = exports.forTestingOnly = void 0;
/**
 * lerpWeak: perform linear interpolation between two numbers.
 *
 *
 * @param v0 starting value, v0 >= 0 and v0 <= 255, integer values only
 * @param v1 ending value v1 >=0 and v1 <= 255, integer values only
 * @param t  interpolation parameter 0 <= t <= 1
 * @returns  interpolated value where the formula for interpolation is v0 + t(v1 - v0)
 */
function lerpWeak(v0, v1, t) {
    return v0 + t * (v1 - v0);
}
/**
 * lerpStrong: perform linear interpolation between two numbers.
 * TODO: write a strong spec — applicable everywhere lerp is used,
 *       including implementing interpolate.
 *
 * @param v0 starting value
 * @param v1 ending value
 * @param t  interpolation parameter
 * @returns  interpolated value
 */
function lerpStrong(v0, v1, t) {
    // TODO: implement
    throw new Error('Not implemented');
}
/**
 * PS1 instructions: both implementations are exported for PS1 testing purposes only.
 */
exports.forTestingOnly = { lerpWeak: lerpWeak, lerpStrong: lerpStrong };
/**
 * lerp: perform linear interpolation between two numbers.
 * TODO: update this export to use lerpStrong once it is implemented.
 */
exports.lerp = lerpWeak;
