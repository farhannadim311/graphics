/**
 * Tests for src/toolbox.ts — your custom animation toolbox functions.
 */

import assert from 'node:assert';
import { describe, it } from 'mocha';
// TODO (problem 7c): import your toolbox functions here once you have written them.
import { generatesequence } from '../src/toolbox.js';
import { assertApproxEqual } from '../src/utils.js';

// ============================================================
// Tests for toolbox functions
// ============================================================
//
// Testing strategy:
//  partition on num:
//    num = 2
//    num > 2
//  parition on upto:
//      arbitrary upto numbers since behavior is same, we will check last element is equal to upto

describe('generateSequence', function () {
    // TODO (problem 7c): replace these stubs with real tests for your functions.

    it('tests num = 2 and upto = 1', function () {
        const result = generatesequence(2, 1);
        assert.strictEqual(result.length, 2);
        assertApproxEqual(result[0], 0)
        assert.strictEqual(result[result.length - 1], 1);
    });
    
    it('tests num = 5 and upto = 1', function () {
        const result = generatesequence(5, 1);
        assert.strictEqual(result.length, 5);
        assertApproxEqual(result[0], 0)
        assertApproxEqual(result[1], 0.25);
        assertApproxEqual(result[2], 0.5);
        assertApproxEqual(result[3], 0.75)
        assert.strictEqual(result[result.length - 1], 1);
    });
});
