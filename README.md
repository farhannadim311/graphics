# Graphics

A TypeScript library for generating procedural SVG graphics and complex animations using bezier curves. Developed as part of [MIT 6.102 (Software Construction)](https://web.mit.edu/6.102/www/sp24/) Problem Set 1: Specific Graphics.

## Features

- **Procedural Graphics:** Generate programmatic SVG graphics.
- **Bezier Curves:** Construct complex paths and animations using bezier curves.
- **Color Interpolation:** Seamless color blending and palette generation.
- **Easing Functions:** Smooth, continuous animations.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- [npm](https://npmjs.com/) 

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/farhannadim311/graphics.git
   cd graphics
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

### Usage

Build the project and run the example animations:

```sh
npm start
```

This command compiles the TypeScript code and executes the examples in `main.ts`, generating `example1.html` and `example2.html` which contain the animated SVG graphics. You can open these files in your web browser to view the animations.

### Testing

Run the provided unit tests:

```sh
npm test
```

To run tests with a code coverage report:

```sh
npm run coverage
```

## Structure

- `src/`: Core logic including curve generation (`curves.ts`), color interpolation (`colors.ts`), and the main animation toolbox (`toolbox.ts`).
- `lib/`: Provided SVG animation rendering utilities (`animate.ts`).
- `test/`: Mocha unit tests for the modules.
- `main.ts`: Entry point for generating the example animations.
