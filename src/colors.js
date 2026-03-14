"use strict";
/**
 * Module src/colors
 * Functions for working with RGB colors.
 */
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.lerpColor = lerpColor;
exports.fillGradient = fillGradient;
exports.makePalette = makePalette;
exports.interpolate = interpolate;
var lerp_js_1 = require("./lerp.js");
/**
 * Perform linear interpolation between RGB colors,
 * [r,g,b] tuples of integers 0 <= r,g,b <= 255.
 *
 * @param c0 initial RGB color
 * @param c1 final RGB color
 * @param t  parameter 0 <= t <= 1
 * @returns  the RGB color whose components are linearly interpolated between
 *           corresponding components of c0 and c1 with parameter t,
 *           rounded to the nearest integer (half up)
 */
function lerpColor(c0, c1, t) {
    var result = [0, 0, 0];
    for (var _i = 0, _a = c0.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], value = _b[1];
        result[index] = Math.round((0, lerp_js_1.lerp)(c0[index], c1[index], t));
    }
    return __spreadArray([], result, true);
}
/**
 * Fill in a multicolor gradient that transitions between the provided colors
 * in the specified steps. All colors are [r,g,b] tuples of integers 0 <= r,g,b <= 255.
 *
 * For example, given:
 *   { 0: [0,0,252], 3: [0,126,0], 5: [254,0,0] }
 * Modifies the input to contain:
 *   { 0: [0,0,252], 1: [0,42,168], 2: [0,84,84], 3: [0,126,0], 4: [127,63,0], 5: [254,0,0] }
 * and returns 3.
 *
 * @param colors a map of integer keys to RGB colors, not containing keys that
 *               differ by more than 2^10; mutated so that its keys are the
 *               integers from the lowest to highest initial keys, inclusive,
 *               and each key k maps to:
 *               - colors[k] if k is initially a key in colors
 *               - otherwise, letting prev and next be the nearest lower and
 *                 higher initial keys, the linear interpolation between
 *                 colors[prev] and colors[next], rounded (half up), at t
 *                 equal to k's fractional distance from prev to next
 * @returns      the number of keys added to colors
 */
function fillGradient(colors) {
    //Get keys
    // Iterate through them with a while loop
    // as you go to the next one set the prev one to the next one
    // and the next one will be the next one till the prev one matches the ultimate next one, if it does increment next one
    var count = 0;
    var keysArray = Array.from(colors.keys());
    var length = keysArray[keysArray.length - 1];
    var next_index = 1;
    var start = keysArray[0];
    var next = keysArray[next_index];
    while (start < length) {
        var prevColor = colors.get(start);
        var nextColor = colors.get(next);
        var t = (1 / (next - start));
        if (prevColor !== undefined && nextColor !== undefined) {
            var interpolation = lerpColor(prevColor, nextColor, t);
            colors.set(start + 1, interpolation);
            count += 1;
        }
        start = start + 1;
        if (start + 1 == next) {
            start = next;
            next = keysArray[next_index + 1];
        }
    }
    return count;
}
var colors = new Map([
    [0, [0, 0, 252]],
    [3, [0, 126, 0]],
    [5, [254, 0, 0]],
]);
fillGradient(colors);
/**
 * Produce a palette of RGB colors that have the same saturation and lightness
 * as the input and evenly divide the spectrum of hues using the HSL
 * representation of RGB. All input and output colors are [r,g,b] tuples of
 * integers 0 <= r,g,b <= 255.
 *
 * For example, a palette from pure green (hue=120°, sat=100%, light=50%) and
 * n=4 would have: bright orange (30°), pure green (120°), dodger blue (210°),
 * and fuchsia (300°).
 *
 * @param color base RGB color
 * @param n     number of hues to select; nonnegative integer
 * @returns     an array of exactly all the distinct RGB colors converted (and
 *              rounded, half up) from HSL colors that have:
 *              - hues, in degrees, that are multiples modulo 360 of 360/n
 *                degrees from the hue of `color`
 *              - the same saturation and lightness as `color`
 */
function makePalette(color, n) {
    // TODO: implement using utils.rgbToHsl and utils.hslToRgb
    throw new Error('Not implemented');
}
/**
 * Perform interpolation of scalars with an easing function. The easing
 * function transforms linear change into change that may accelerate,
 * oscillate, etc., and that may not be bounded or endpointed by v0 and v1.
 *
 * @example
 *   interpolate(0, 1, t => t*t, 0.6) = 0.36
 *   interpolate(0, 10, t => t*Math.cos(2*Math.PI*t), 0.4) ≈ -3.236
 *
 * @param v0     value when easing(t) = 0
 * @param v1     value when easing(t) = 1
 * @param easing function mapping input interpolation parameter ti, 0 <= ti <= 1,
 *               to an applied interpolation parameter, unconstrained
 * @param t      input interpolation parameter
 * @returns      the linear interpolation along v0 to v1 at easing(t)
 * @throws       Error if t < 0 or t > 1
 */
function interpolate(v0, v1, easing, t) {
    // TODO: explain at the top of this function body why we cannot use lerp
    // with lerpWeak to implement interpolate.
    // TODO: implement using lerp (now using lerpStrong)
    throw new Error('Not implemented');
}
