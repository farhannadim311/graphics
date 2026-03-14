"use strict";
/**
 * Module src/utils
 * Utility functions.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultTolerance = void 0;
exports.assertApproxEqual = assertApproxEqual;
exports.hslToRgb = hslToRgb;
exports.rgbToHsl = rgbToHsl;
var node_assert_1 = require("node:assert");
/** Default tolerance for assertApproxEqual. */
exports.defaultTolerance = 0.001;
/**
 * Assert that two numbers are approximately equal within the given tolerance.
 *
 * @param actual    actual value
 * @param expected  expected value
 * @param message   optional error message
 * @param tolerance optional error tolerance, overriding the default
 * @throws AssertionError iff |actual - expected| > tolerance
 */
function assertApproxEqual(actual, expected, message, tolerance) {
    if (tolerance === void 0) { tolerance = exports.defaultTolerance; }
    (0, node_assert_1.default)(Math.abs(actual - expected) <= tolerance, message !== null && message !== void 0 ? message : "Expected ".concat(actual, " to be approximately ").concat(expected, " (tolerance ").concat(tolerance, ")"));
}
/**
 * Convert from HSL to nearest (rounded, half up) RGB color.
 *
 * @param hsl HSL color, [h,s,l] tuple with 0 <= h < 360 and 0 <= s,l <= 1
 * @returns   nearest RGB color, [r,g,b] tuple of integers 0 <= r,g,b <= 255
 */
function hslToRgb(hsl) {
    var h = hsl[0], s = hsl[1], l = hsl[2];
    var c = (1 - Math.abs(2 * l - 1)) * s;
    var x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    var m = l - c / 2;
    var r1 = 0, g1 = 0, b1 = 0;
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
    var round = function (v) { return Math.floor(v + 0.5); };
    return [round((r1 + m) * 255), round((g1 + m) * 255), round((b1 + m) * 255)];
}
/**
 * Convert from RGB to HSL color.
 *
 * @param rgb RGB color, [r,g,b] tuple of integers 0 <= r,g,b <= 255
 * @returns   HSL color, [h,s,l] tuple with 0 <= h < 360 and 0 <= s,l <= 1
 */
function rgbToHsl(rgb) {
    var r = rgb[0] / 255;
    var g = rgb[1] / 255;
    var b = rgb[2] / 255;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var l = (max + min) / 2;
    var delta = max - min;
    if (delta === 0) {
        return [0, 0, l];
    }
    var s = delta / (1 - Math.abs(2 * l - 1));
    var h;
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
