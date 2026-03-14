/**
 * Tests for src/utils.ts — any helper functions you add there.
 */
import assert from 'node:assert';
import { describe, it } from 'mocha';
import { assertApproxEqual, hslToRgb, rgbToHsl } from '../src/utils.js';
// ============================================================
// Tests for hslToRgb / rgbToHsl (provided utility functions)
// ============================================================
//
// You don't have to test these, but it can help you build confidence
// in them and catch edge cases before relying on them.
describe('hslToRgb', function () {
    it('pure red: hue=0 sat=1 light=0.5 → [255,0,0]', function () {
        assert.deepStrictEqual(hslToRgb([0, 1, 0.5]), [255, 0, 0]);
    });
    it('pure green: hue=120 sat=1 light=0.5 → [0,255,0]', function () {
        assert.deepStrictEqual(hslToRgb([120, 1, 0.5]), [0, 255, 0]);
    });
    it('white: sat=0 light=1 → [255,255,255]', function () {
        assert.deepStrictEqual(hslToRgb([0, 0, 1]), [255, 255, 255]);
    });
    it('black: sat=0 light=0 → [0,0,0]', function () {
        assert.deepStrictEqual(hslToRgb([0, 0, 0]), [0, 0, 0]);
    });
});
describe('rgbToHsl', function () {
    it('pure red roundtrip', function () {
        const hsl = rgbToHsl([255, 0, 0]);
        assertApproxEqual(hsl[0], 0);
        assertApproxEqual(hsl[1], 1);
        assertApproxEqual(hsl[2], 0.5);
    });
    it('gray: sat=0', function () {
        const hsl = rgbToHsl([128, 128, 128]);
        assertApproxEqual(hsl[1], 0);
    });
});
// ============================================================
// Tests for any helper functions YOU add to utils.ts
// ============================================================
//
// If you add a helper function to utils.ts, write tests for it here.
//# sourceMappingURL=utils.test.js.map