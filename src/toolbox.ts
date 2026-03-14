/**
 * Module src/toolbox
 * Toolbox of functions for constructing simple animations.
 */

import { animateToFile } from '../lib/animate.js';
import type { Animation } from '../lib/animate.js';
// TODO: import functions you need from colors, curves, and utils

// -------------------------------------------------------------------------
// TODO (problem 7a-b): draft and document at most THREE toolbox functions
// that make it easy to build animations like the two examples below.
//
// Each function should have a clear TypeDoc spec with preconditions and
// postconditions.  When preconditions can't be checked statically, check
// them at runtime and fail fast.
// -------------------------------------------------------------------------

/**
 * TODO: replace this stub with your first toolbox function.
 */
export function todo(): void {
    throw new Error('Not implemented');
}

// -------------------------------------------------------------------------
// Handout example implementations (problem 7d-e)
// -------------------------------------------------------------------------

/**
 * Generate and save example #1 "alley-oop" from the handout to "example1.html".
 */
export function handoutExampleOne(): void {
    // Necessary numbers (from the handout):
    //   control points: (0,9), (10,-6), (20,16), (30,0)  [the alley-oop arc]
    //   number of frames: 48  (2 seconds at 24 fps)
    //   color: choose an appropriate single color or gradient

    // TODO: implement using your toolbox functions + bezierPath + animateToFile
    throw new Error('Not implemented');
}

/**
 * Generate and save example #2 "rainbow connection" from the handout to "example2.html".
 */
export function handoutExampleTwo(): void {
    // Necessary numbers (from the handout):
    //   control points: (0,9), (50,9), (0,0), (30,1)
    //   number of frames: 48
    //   palette: makePalette with n colors

    // TODO: implement using your toolbox functions + bezierPath + makePalette + animateToFile
    throw new Error('Not implemented');
}
