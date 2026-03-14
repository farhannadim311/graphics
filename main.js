"use strict";
/**
 * main.ts — run this with `npm start` to generate the example animations.
 * Not part of the spec or grading; feel free to modify.
 */
Object.defineProperty(exports, "__esModule", { value: true });
//import { handoutExampleOne, handoutExampleTwo } from './src/toolbox.js';
//console.log('Generating example animations...');
//handoutExampleOne();
//handoutExampleTwo();
//console.log('Done. Open example1.html and example2.html in your browser.');
var utils_js_1 = require("./src/utils.js");
var color = [120, 40, 20];
var hsl = (0, utils_js_1.rgbToHsl)(color);
var back = (0, utils_js_1.hslToRgb)(hsl);
console.log('original:', color);
console.log('roundtrip:', back);
