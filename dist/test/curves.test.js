/**
 * Tests for src/curves.ts — bezierInterpolate and bezierPath.
 */
import assert from 'node:assert';
import { describe, it } from 'mocha';
import { bezierInterpolate, bezierPath } from '../src/curves.js';
import { assertApproxEqual } from '../src/utils.js';
// ============================================================
// Tests for bezierInterpolate
// ============================================================
//
// Testing strategy:
//   TODO (problem 5g): partition the inputs after you have written your
//   stronger spec. Document your strategy here.
//   Suggested partitions (will depend on your spec):
//     - single control point (n=0, trivial curve)
//     - two control points (linear, n=1)
//     - three control points (quadratic, n=2)
//     - four control points (cubic, n=3)
//     - t = 0 (should return first control point)
//     - t = 1 (should return last control point)
//     - 0 < t < 1
//     - empty controlPoints: should throw
describe('bezierInterpolate', function () {
    // TODO (problem 5g): write your own tests based on your spec.
    it('throws for empty control points', function () {
        assert.throws(() => bezierInterpolate([], 0));
    });
    it('covers single control point (t=0)', function () {
        const p = { x: 3, y: 7 };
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
        const pts = [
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
//   TODO (problem 5g): partition the inputs after you have written your
//   stronger spec. Document your strategy here.
//   Suggested partitions (will depend on your spec):
//     - renameMe = undefined
//     - renameMe = 0 (or some integer), renameMe > 0
//     - identity easing vs non-trivial easing
//     - first point in result = P_0, last = P_n
//     - length of result
describe('bezierPath', function () {
    // TODO (problem 5g): write your own tests based on your spec.
    it('covers result starts at P_0 and ends at P_n for identity easing', function () {
        const pts = [
            { x: 0, y: 9 }, { x: 10, y: -6 }, { x: 20, y: 16 }, { x: 30, y: 0 },
        ];
        const identity = (t) => t;
        // TODO: update the third argument once you have renamed/typed it
        const path = bezierPath(pts, identity, undefined);
        // First point should equal P_0
        assertApproxEqual(path[0].x, 0);
        assertApproxEqual(path[0].y, 9);
        // Last point should equal P_n
        assertApproxEqual(path[path.length - 1].x, 30);
        assertApproxEqual(path[path.length - 1].y, 0);
    });
});
//# sourceMappingURL=curves.test.js.map