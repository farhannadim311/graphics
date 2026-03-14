/**
 * Module src/utils
 * Utility functions.
 */
import assert from 'node:assert';
/** Default tolerance for assertApproxEqual. */
export const defaultTolerance = 0.001;
/**
 * Assert that two numbers are approximately equal within the given tolerance.
 *
 * @param actual    actual value
 * @param expected  expected value
 * @param message   optional error message
 * @param tolerance optional error tolerance, overriding the default
 * @throws AssertionError iff |actual - expected| > tolerance
 */
export function assertApproxEqual(actual, expected, message, tolerance = defaultTolerance) {
    assert(Math.abs(actual - expected) <= tolerance, message ?? `Expected ${actual} to be approximately ${expected} (tolerance ${tolerance})`);
}
/**
 * Convert from HSL to nearest (rounded, half up) RGB color.
 *
 * @param hsl HSL color, [h,s,l] tuple with 0 <= h < 360 and 0 <= s,l <= 1
 * @returns   nearest RGB color, [r,g,b] tuple of integers 0 <= r,g,b <= 255
 */
export function hslToRgb(hsl) {
    const [h, s, l] = hsl;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r1 = 0, g1 = 0, b1 = 0;
    if (h < 60) {
        r1 = c;
        g1 = x;
        b1 = 0;
    }
    else if (h < 120) {
        r1 = x;
        g1 = c;
        b1 = 0;
    }
    else if (h < 180) {
        r1 = 0;
        g1 = c;
        b1 = x;
    }
    else if (h < 240) {
        r1 = 0;
        g1 = x;
        b1 = c;
    }
    else if (h < 300) {
        r1 = x;
        g1 = 0;
        b1 = c;
    }
    else {
        r1 = c;
        g1 = 0;
        b1 = x;
    }
    // Round half up: Math.floor(v + 0.5)
    const round = (v) => Math.floor(v + 0.5);
    return [round((r1 + m) * 255), round((g1 + m) * 255), round((b1 + m) * 255)];
}
/**
 * Convert from RGB to HSL color.
 *
 * @param rgb RGB color, [r,g,b] tuple of integers 0 <= r,g,b <= 255
 * @returns   HSL color, [h,s,l] tuple with 0 <= h < 360 and 0 <= s,l <= 1
 */
export function rgbToHsl(rgb) {
    const r = rgb[0] / 255;
    const g = rgb[1] / 255;
    const b = rgb[2] / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    const delta = max - min;
    if (delta === 0) {
        return [0, 0, l];
    }
    const s = delta / (1 - Math.abs(2 * l - 1));
    let h;
    if (max === r) {
        h = 60 * (((g - b) / delta) % 6);
    }
    else if (max === g) {
        h = 60 * ((b - r) / delta + 2);
    }
    else {
        h = 60 * ((r - g) / delta + 4);
    }
    if (h < 0) {
        h += 360;
    }
    return [h, s, l];
}
//# sourceMappingURL=utils.js.map