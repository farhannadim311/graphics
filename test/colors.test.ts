/**
 * Tests for src/colors.ts — lerpColor, fillGradient, makePalette, interpolate.
 */

import assert from 'node:assert';
import { describe, it } from 'mocha';
import { lerpColor, fillGradient, makePalette, interpolate, type Color } from '../src/colors.js';
import { assertApproxEqual } from '../src/utils.js';
import { NOMEM } from 'node:dns';

// ============================================================
// Tests for lerpColor
// ============================================================
//
// Testing strategy:
//   
//   partition on c0:
//.     c0 = [0,0,0] 
//      c0 = [255,255,255] 
//      c0 is an array of integer of values (0, 255) 
//   partition on c1:
//      c1 = [0, 0, 0] 
//      c1 = [255, 255, 255] 
//      c1 is an array of integer of values (0, 255) 
//   paritition on t:
//      t = 0 
//      t = 1 
//      t is a value (0,1)
//   partition on rounding numbers
//          two test cases to ensure numbers are rounded to the nearest integer
//              one test case to make sure they round down
//              one test case to make sure they round up
//v0 + t(v1 - v0)
function sameElements(a : Color[], b : Color[]): boolean{
    if(a.length !== b.length) return false;

    const normalise = (arr: Color[]) =>
        arr.map(inner => inner.join(",")).sort();
    const na = normalise(a);
    const nb = normalise(b);
    for (let i = 0; i < na.length; i++){
        if (na[i] !== nb[i]) return false;
    }
    return true;
}

describe('lerpColor', function () {
    it('covers the case of all 0', function(){
        const c0: Color = [0, 0, 0];
        const c1: Color = [0, 0, 0];
        const result: Color = [0, 0, 0];
        assert.deepStrictEqual(lerpColor(c0, c1, 0), result);
    });

    it('covers the case of all max values', function(){
        const c0: Color = [255, 255, 255];
        const c1: Color = [255, 255, 255];
        const result: Color = [255, 255 , 255];
        assert.deepStrictEqual(lerpColor(c0, c1, 1), result);
    });

    it('covers a more general case with rounding', function(){
        const c0: Color = [120, 154, 200];
        const c1: Color = [10, 24, 100];
        const result: Color = [96, 125, 178] // This covers the cases of rounding up and down both
        assert.deepStrictEqual(lerpColor(c0, c1, 0.22), result);
    });

    it('covers the 0.5 case of rounding', function(){
        const c0: Color = [100, 100, 100];
        const c1: Color = [101, 101, 101];
        const result: Color = [101, 101, 101];
        assert.deepStrictEqual(lerpColor(c0, c1, 0.5), result);
    });

});

// ============================================================
// Tests for fillGradient
// ============================================================
//
// Testing strategy:
//   TODO (problem 3a): partition the inputs and document your strategy here.
//   partition on colors:
//      colors is already filled, count will be 0
//      color containing one missing key in the middle, count of 1
//      a general case of a few missing keys , example count = 2 or more - tick

describe('fillGradient', function () {
    it('covers example from spec, general case', function () {
        const colors: Map<number, Color> = new Map([
            [0, [0, 0, 252]],
            [3, [0, 126, 0]],
            [5, [254, 0, 0]],
        ]);
        const added = fillGradient(colors);
        assert.strictEqual(added, 3);
        assert.deepStrictEqual(colors.get(0), [0, 0, 252]);
        assert.deepStrictEqual(colors.get(3), [0, 126, 0]);
        assert.deepStrictEqual(colors.get(5), [254, 0, 0]);
        assert.deepStrictEqual(colors.get(1), [0, 42, 168]);
        assert.deepStrictEqual(colors.get(2), [0, 84, 84]);
        assert.deepStrictEqual(colors.get(4), [127, 63, 0]);
    });
    
    it('covers the case where color is already filled', function(){
        const colors: Map<number, Color> = new Map([
            [0, [0 , 0, 252]]
        ]);
        const resultMap: Map<number, Color> = new Map([
            [0, [0, 0, 252]]
        ]);
        const added = fillGradient(colors);
        assert.strictEqual(added, 0);
        assert.deepStrictEqual(colors, resultMap);
    });

    it('covers the case where there is one missing link', function(){
        const colors: Map<number, Color> = new Map([
            [3, [0, 126, 0]],
            [5, [254, 0, 0]],
        ]);
        const result: Map<number, Color> = new Map([
            [3, [0, 126, 0]],
            [4, [127, 63, 0]],
            [5, [254, 0 ,0]],
        ]);
        const added = fillGradient(colors);
        assert.strictEqual(added, 1);
        assert.deepStrictEqual(colors, result)

    })
});

// ============================================================
// Tests for makePalette
// ============================================================
//
// Testing strategy:
//   TODO (problem 4a): partition the inputs and document your strategy here.
//   partition on color:
//      black - [0,0,0] - tick
//      white - [255, 255, 255]
//      a base color such as green [0, 255, 0]
//      a normal color with a mix of 3 values
//  partition on n:
//      n = 0 - tick
//      n = 1 ; returning the color back
//      n > 1

describe('makePalette', function () {

    it('covers n = 0', function(){
        const palette = makePalette([0,0,0], 0);
        assert.strictEqual(palette.length, 0);
        assert.deepStrictEqual(palette, []);
    });

    it('covers n > 1 and color is white', function(){
        const palette = makePalette([255, 255, 255], 2);
        const c1 : Color = [255, 255, 255];
        const c2 : Color = [255, 255, 255]
        assert.strictEqual(palette.length, 2);
        assert.deepStrictEqual(palette, [c1, c2]);
    });

    it('covers n = 1 and color is a mix', function(){
        const palette = makePalette([120, 40, 20], 1);
        const c1 : Color = [120, 40, 20];
        assert.strictEqual(palette.length, 1);
        assert.deepStrictEqual(palette, [c1]);
    })

    it('covers example: n=4 from pure green produces 4 colors', function () {
        const palette = makePalette([0, 255, 0], 4);
        const res : Color[] = [[255, 128, 0], [0, 255, 0], [0, 128, 255], [255, 0 ,255]];
        assert.strictEqual(palette.length, 4);
        assert.deepStrictEqual(sameElements(palette, res), true);
    });
});

// ============================================================
// Tests for interpolate
// ============================================================
//
// Testing strategy:
//   TODO (problem 5g): partition the inputs and document your strategy here.
//   partition on v0:
//      v0 = 0 - tick, v0 < 0 - tick, v0 > 0 -tick
//   partition on v1:
//      v1 = 0, v1 < 0 - tick, v1 > 0 - tick
//  partition on t:
//      t = 0 - tick, t = 1 - tick, t = (0, 1) - tick, t < 0 - tick, t > 1 - tick
//  partition on easing:
//      linear - tick, quadratic - tick, trig - tick, log, exponent, factorial -tick

describe('interpolate', function () {
   
//v0 + t(v1 - v0)
    it('covers example: quadratic easing', function () {
        assertApproxEqual(interpolate(0, 1, t => t * t, 0.6), 0.36);
    });

    it('covers example: cosine easing', function () {
        assertApproxEqual(
            interpolate(0, 10, t => t * Math.cos(2 * Math.PI * t), 0.4),
            -3.236,
        );
    });
    it('throws when t < 0', function () {
        assert.throws(() => interpolate(0, 1, t => t, -0.1));
    });

    it('throws when t > 1', function () {
        assert.throws(() => interpolate(0, 1, t => t, 1.1));
    });

    it('covers t = 1 and v0 > 0 and linear func and v1 = 0', function(){
        assert.strictEqual(interpolate(1 , 0, t => t, 1), 0);
    });

    it('covers v0 < 0 and v1 < 0 and factorial', function () {
        assert.strictEqual(
            interpolate(-2, -2, t => [...Array(t)].reduce((p, _, i) => p * (i + 1), 1), 0),-2);
    });

    it('covers t = 1 and log', function(){
        assertApproxEqual(interpolate(5, 8, t => Math.log10(t), 1), 5);
    });

    it('covers exponent', function(){
        assertApproxEqual(interpolate(10, 20, t => t**2 , 0.5), 12.5);
    });
});
