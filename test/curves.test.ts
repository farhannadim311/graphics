/**
 * Tests for src/curves.ts — bezierInterpolate and bezierPath.
 */

import assert from 'node:assert';
import { describe, it } from 'mocha';
import { bezierInterpolate, bezierPath, type Point } from '../src/curves.js';
import { assertApproxEqual } from '../src/utils.js';

// ============================================================
// Tests for bezierInterpolate
// ============================================================
//
// Testing strategy:
//   TODO (problem 5g): partition the inputs after you have written your
//   stronger spec. Document your strategy here.
//   partitions::
//     - single control point (n=0, trivial curve) -tick
//     - two control points (linear, n=1) - tick
//     - four control points (quartic, n=3) - tick
//       empty control point should throw an exception
//     - t = 0 (should return first control point) - tick
//     - t = 1 (should return last control point) - tick
//     - 0 < t < 1     
//v0 + t(v1 - v0)
describe('bezierInterpolate', function () {

    it('throws for empty control points', function () {
        assert.throws(() => bezierInterpolate([], 0));
    });

    it('covers single control point (t=0)', function () {
        const p: Point = { x: 3, y: 7 };
        const result = bezierInterpolate([p], 0);
        assertApproxEqual(result.x, 3);
        assertApproxEqual(result.y, 7);
    });

    it('covers two control points at t=0 returns first', function () {
        const result = bezierInterpolate([{ x: 0, y: 0 }, { x: 10, y: 10 }], 0);
        assertApproxEqual(result.x, 0);
        assertApproxEqual(result.y, 0);
    });

    it('covers two control points at t=1 returns last', function () {
        const result = bezierInterpolate([{ x: 0, y: 0 }, { x: 10, y: 10 }], 1);
        assertApproxEqual(result.x, 10);
        assertApproxEqual(result.y, 10);
    });

    it('covers cubic curve at t=1/3 from handout example', function () {
        // Control points: (0,9), (10,-6), (20,16), (30,0)
        // t=1/3 → approximately (10, 3.56)
        //v0 + t(v1 - v0)
        const pts: Point[] = [
            { x: 0, y: 9 }, { x: 10, y: -6 }, { x: 20, y: 16 }, { x: 30, y: 0 },
        ];
        const result = bezierInterpolate(pts, 1 / 3);
        assertApproxEqual(result.x, 10, 'x at t=1/3', 0.1);
        assertApproxEqual(result.y, 3.56, 'y at t=1/3', 0.1);
    });
});

// ============================================================
// Tests for bezierPath
// ============================================================
//
// Testing strategy:
//   partition on controlPoints:
//      linear -done
//      quartic - done
//  parition on easing:
//      linear - done
//      quadratic
//      trig
//  partition on t:
//      t undefined - tick
//      t of all 0's - tick
//      t of all 1's - tick
//      t consists of values between 0 and 1 - tick
//      t length = 1 - done
//      t length > 1 - done
// v0 + t(v1 - v0)

describe('bezierPath', function () {
    it('covers result starts at P_0 and ends at P_n for identity easing', function () {
        const pts: Point[] = [
            { x: 0, y: 9 }, { x: 10, y: -6 }, { x: 20, y: 16 }, { x: 30, y: 0 },
        ];
        const identity = (t: number): number => t;
        const t:number[] = [0, 0.2, 0.4, 0.6, 0.8 , 1.0]; //kept it as a reference this is the t, we will use if its undefined
        const path = bezierPath(pts, identity, undefined);
        assertApproxEqual(path[0].x, 0);
        assertApproxEqual(path[0].y, 9);
        assertApproxEqual(path[1].x, 6);
        assertApproxEqual(path[1].y, 3.84);
        assertApproxEqual(path[2].x, 12);
        assertApproxEqual(path[2].y, 3.96);
        assertApproxEqual(path[3].x, 18);
        assertApproxEqual(path[3].y, 5.76);
        assertApproxEqual(path[4].x, 24);
        assertApproxEqual(path[4].y, 5.64);
        assertApproxEqual(path[path.length - 1].x, 30);
        assertApproxEqual(path[path.length - 1].y, 0);
    });

    it('covers linear points with all t = 0s, and t length = 1', function(){
        const pts: Point[] = [
            {x : 0 , y: 9}, {x: 10, y: -6}
        ];
        const identity = (t: number): number => t;
        const t:number[] = [0];
        const path = bezierPath(pts, identity, t);
        assert.strictEqual(path.length, 1);
        assertApproxEqual(path[0].x, 0);
        assertApproxEqual(path[0].y, 9);
    });

     it('covers linear points with all t = 1s, and t length = 1', function(){
        const pts: Point[] = [
            {x : 0 , y: 9}, {x: 10, y: -6}
        ];
        const identity = (t: number): number => t;
        const t:number[] = [1];
        const path = bezierPath(pts, identity, t);
        assert.strictEqual(path.length, 1);
        assertApproxEqual(path[0].x, 10);
        assertApproxEqual(path[0].y, -6);
    });

   it('covers result starts at P_0 and ends at P_n for identity easing (trig)', function () {
    const pts: Point[] = [
        { x: 0, y: 9 }, { x: 10, y: -6 }, { x: 20, y: 16 }, { x: 30, y: 0 },
    ];
    const trig = (t: number): number => Math.sin(t);
    const t: number[] = [0, 0.2, 0.4, 0.6, 0.8, 0.9];
    const path = bezierPath(pts, trig, t);
    assert.strictEqual(path.length, 6);
    assertApproxEqual(path[0].x, 0);
    assertApproxEqual(path[0].y, 9);
    assertApproxEqual(path[1].x, 5.9601);
    assertApproxEqual(path[1].y, 3.8529);
    assertApproxEqual(path[2].x, 11.6826);
    assertApproxEqual(path[2].y, 3.8799);
    assertApproxEqual(path[3].x, 16.9393);
    assertApproxEqual(path[3].y, 5.4787);
    assertApproxEqual(path[4].x, 21.5207);
    assertApproxEqual(path[4].y, 6.1532);
    assertApproxEqual(path[5].x, 23.4998);
    assertApproxEqual(path[5].y, 5.8112);
});

it('covers result starts at P_0 and ends at P_n for identity easing (quad)', function () {
    const pts: Point[] = [
        { x: 0, y: 9 }, { x: 10, y: -6 }, { x: 20, y: 16 }, { x: 30, y: 0 },
    ];
    const quad = (t: number): number => t ** 2;
    const t: number[] = [0, 0.2, 0.4, 0.6, 0.8, 1.0];
    const path = bezierPath(pts, quad, t);
    assert.strictEqual(path.length, 6);
    assertApproxEqual(path[0].x, 0);
    assertApproxEqual(path[0].y, 9);
    assertApproxEqual(path[1].x, 1.2);
    assertApproxEqual(path[1].y, 7.3728);
    assertApproxEqual(path[2].x, 4.8);
    assertApproxEqual(path[2].y, 4.3344);
    assertApproxEqual(path[3].x, 10.8);
    assertApproxEqual(path[3].y, 3.6864);
    assertApproxEqual(path[4].x, 19.2);
    assertApproxEqual(path[4].y, 6.0048);
    assertApproxEqual(path[5].x, 30);
    assertApproxEqual(path[5].y, 0);
});


});
