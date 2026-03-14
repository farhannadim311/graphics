/**
 * Tests for src/lerp.ts — lerpWeak and lerpStrong.
 */
import assert from 'node:assert';
import { describe, it } from 'mocha';
import { forTestingOnly } from '../src/lerp.js';
import { assertApproxEqual } from '../src/utils.js';
const { lerpWeak, lerpStrong } = forTestingOnly;
// ============================================================
// Tests for lerpWeak
// ============================================================
//
// Testing strategy:
//   TODO (problem 2b): partition the inputs and document your strategy here.
//   partition on v0: 
//      v0 = 0 
//      v0 = 255  
//      v0 is a number in between 0 and 255 exclusive - tick
//   partition on v1:
//      v1 = 0 
//      v1 = 255 
//      v1 is a number between 0 and 255 exclusive
//   partition on t:
//      t = 0 
//      t = 1 
//      t is a number between 0 and 1 exclusive
//.   partition on signs
//      v1 - v0 will be negative
//      v1 - v0 will be positive 
//      v1 - v0 will be zero 
describe('lerpWeak', function () {
    // TODO: throw away this example and write your own test cases.
    // Keep each test case in its own it() block.
    // Formula so that i don't have to keep going back on forth between the files
    // v0 + t(v1 - v0)
    it('covers where all the values are 0', function () {
        assert.strictEqual(lerpWeak(0, 0, 0), 0);
    });
    it('covers example: v0 = 254, v1 = 255, t = 1', function () {
        assert.strictEqual(lerpWeak(254, 255, 1), 255);
    });
    it('covers example where v1 - v0 < 0 and v1,t are not edge values', function () {
        assertApproxEqual(lerpWeak(255, 254, 0.5), 254.5);
    });
});
// ============================================================
// Tests for lerpStrong
// ============================================================
//
// Testing strategy:
//   parition on v0:
//      v0 = 0, v0 > 255, v0 = 255, v0 < 0
//   partition on v1:
//      v1 = 0, v1 > 255, v1 = 255, v1 < 0
//   partition on t:
//      t = 0, t = 1, t < 0, t > 1
//   partition on signs
//      v1 - v0 will be negative
//      v1 - v0 will be positive 
//      v1 - v0 will be zero
describe('lerpStrong', function () {
    // TODO: write your own test cases.
    //v0 + t(v1 - v0)
    it('covers where all the values are 0', function () {
        assert.strictEqual(lerpStrong(0, 0, 0), 0);
    });
    it('covers example: v0 = 254, v1 = 255, t = 1', function () {
        assert.strictEqual(lerpStrong(254, 255, 1), 255);
    });
    it('covers example where v1 - v0 < 0 and v1,t are not edge values', function () {
        assertApproxEqual(lerpStrong(255, 254, 0.5), 254.5);
    });
    it('covers example: t < 0 and v0 > 255 and v1 < 0', function () {
        assert.strictEqual(lerpStrong(290, -10, -1), 590);
    });
    it('covers example: t > 1 and v2 > 255 and v1 < 0', function () {
        assert.strictEqual(lerpStrong(-10, 270, 2), 550);
    });
});
//# sourceMappingURL=lerp.test.js.map