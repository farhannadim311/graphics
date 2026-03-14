/**
 * Module src/utils
 * Utility functions.
 */
import type { Color } from './colors.js';
/** Default tolerance for assertApproxEqual. */
export declare const defaultTolerance: number;
/**
 * Assert that two numbers are approximately equal within the given tolerance.
 *
 * @param actual    actual value
 * @param expected  expected value
 * @param message   optional error message
 * @param tolerance optional error tolerance, overriding the default
 * @throws AssertionError iff |actual - expected| > tolerance
 */
export declare function assertApproxEqual(actual: number, expected: number, message?: string, tolerance?: number): void;
/**
 * Convert from HSL to nearest (rounded, half up) RGB color.
 *
 * @param hsl HSL color, [h,s,l] tuple with 0 <= h < 360 and 0 <= s,l <= 1
 * @returns   nearest RGB color, [r,g,b] tuple of integers 0 <= r,g,b <= 255
 */
export declare function hslToRgb(hsl: Color): Color;
/**
 * Convert from RGB to HSL color.
 *
 * @param rgb RGB color, [r,g,b] tuple of integers 0 <= r,g,b <= 255
 * @returns   HSL color, [h,s,l] tuple with 0 <= h < 360 and 0 <= s,l <= 1
 */
export declare function rgbToHsl(rgb: Color): Color;
//# sourceMappingURL=utils.d.ts.map