/**
 * Module src/toolbox
 * Toolbox of functions for constructing simple animations.
 */

import { animateToFile } from '../lib/animate.js';
import type {Polyline, Frame, Animation } from '../lib/animate.js';
import { bezierPath } from './curves.js';
import type {Point} from './curves.js';
import type {Color} from './colors.js';
import {lerpColor, makePalette} from './colors.js';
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
 * @param num this is the number of evenly spaced points we want > 2
 * @param upto this is number upto we are going to go 
 * @returns an list of numbers of evenly spaced points from 0 to the paramter upto consiting of length num, the last element will be equal to upto
 */export function generatesequence(num: number, upto: number): number[]{
    let result: number[] = []
    while(result.length != num){
        result.push((result.length / (num - 1)) * upto);
    }
    return result;

 }
// -------------------------------------------------------------------------
// Handout example implementations (problem 7d-e)
// -------------------------------------------------------------------------

/**
 * Generate and save example #1 "alley-oop" from the handout to "example1.html".
 */
export function handoutExampleOne(): void {
    const easing_function = (t: number) => 4 * (t - 1/2)**3 + 1/2;
    const t: number[] = generatesequence(24, 1);
    const controlPoints: Point[] = [{x:0, y:0}, {x:40, y:100}, {x:80, y:0}];
    const curve1: Point[] = [{x:10, y:10}, {x:10, y:17}, {x:20, y:17}, {x:20, y:10}];
    const curve2: Point[] = [{x:10, y:10}, {x:10, y:3}, {x:20, y:3}, {x:20, y:10}];
    const animation: Frame[] = [];
    const path = bezierPath(controlPoints, easing_function, t);
    const colorPath: Color[] = t.map(interval => lerpColor([128, 128, 128], [173, 255, 47], interval));
    const circlePath1 = bezierPath(curve1, t => t, t);
    const circlePath2 = bezierPath(curve2, t => t, t);

    for (const [index, p] of path.entries()) {
        const frame: Polyline[] = [];
        const shifted1 = circlePath1.map(pt => ({ x: pt.x + p.x, y: pt.y + p.y }));
        const shifted2 = circlePath2.map(pt => ({ x: pt.x + p.x, y: pt.y + p.y }));
        frame.push({ color: colorPath[index], points: shifted1 });
        frame.push({ color: colorPath[index], points: shifted2 });
        animation.push(frame);
    }

    animateToFile(animation, "example1.html");
}

/**
 * Generate and save example #2 "rainbow connection" from the handout to "example2.html".
 */
export function handoutExampleTwo(): void {
    // Necessary numbers (from the handout):
    //   control points: (0,9), (50,9), (0,0), (30,1)
    //   number of frames: 48
    //   palette: makePalette with n colors
    const easing_function = (t: number) => t;
    const curve1: Point[] = [{x: 50, y:25}, {x: 34, y:42}, {x: 2, y: 36}, {x: 0, y: 0}, {x: 50, y: -40}];
    const curve2: Point[] = [{x: 50, y: -40}, {x: 100, y: 0}, {x: 98, y: 36}, {x: 66, y :42}, {x: 50, y: 25}];
    const tArr: Point[] = [0.25, 1, -1, 1, 1, 1, 1].map(v => ({x : v, y: 0}));
    let intervals: number[] = generatesequence(48, 1);
    const animation: Frame[] = [];  
    const colorPath = makePalette([39, 229, 220], 48);
    const offset = bezierPath(tArr, easing_function, intervals);
    for (const [index, p] of offset.entries()) {
        const frame: Polyline[] = [];
        const frameT = p.x;
        const frameTValues = generatesequence(20, frameT);
        const shifted1 = bezierPath(curve1, easing_function, frameTValues);
        const shifted2 = bezierPath(curve2, easing_function, frameTValues);
        for(let i = 0; i < shifted1.length -1; i++){
            frame.push({ color: colorPath[i], points: [shifted1[i], shifted1[i + 1]]});
            frame.push({ color: colorPath[i], points: [shifted2[i], shifted2[i + 1]]});
        }
        animation.push(frame);
    }

    animateToFile(animation, "example2.html");

}
