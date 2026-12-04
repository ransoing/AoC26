import { sum } from 'lodash';
import { isPointInPolygon } from 'geolib';
import { NO_EXPECTED_EXAMPLE_SOLUTION, outputAnswersIndividually, outputAnswersTogether } from '../output-answers';
import { parseAsXyGrid } from '../util/grid';
import { product } from '../util/math';
import { countDiffs } from '../util/misc';
import { parseIntegers } from '../util/parse';
import { Range } from '../util/range';
import { Range2D } from '../util/range2d';
import { Range3D } from '../util/range3d';
import { findInsertIndexBinary } from '../util/search';
import { XYZ } from '../util/xyz';
const areaOfPolygon = require( 'area-polygon' );

// use either `solve` and `outputAnswersIndividually` for separate part 1 and part 2 solutions,
// or `solveBothParts` and `outputAnswersTogether` for a single solution function that returns both parts as a two-element array

function solve( input: string ) {
    // const blocks = input.split( '\n\n' ).map( block => block.split('\n') );
    // const steps = input.split( '\n' ).map( line => line.split(',') );
    // const lines = input.split( '\n' );
    // const grid = parseAsXyGrid( input );
}

outputAnswersIndividually({
    part1: {
        solver: ( input: string ) => solve( input ),
        expectedExampleSolution: null, // define this
        exampleInputPath: `${__dirname}/example-input`,
        fullInputPath: `${__dirname}/full-input`
    },
    part2: {
        solver: ( input: string ) => null, // define this
        expectedExampleSolution: null, // define this. Use NO_EXPECTED_EXAMPLE_SOLUTION if there is no example solution provided
        exampleInputPath: `${__dirname}/example-input`,
        fullInputPath: `${__dirname}/full-input`
    }
});


function solveBothParts( input: string ): [any, any] {
    // const blocks = input.split( '\n\n' ).map( block => block.split('\n') );
    // const steps = input.split( '\n' ).map( line => line.split(',') );
    // const lines = input.split( '\n' );
    // const grid = parseAsXyGrid( input );

    return [null, null];
}

outputAnswersTogether({
    solver: ( input: string ) => solveBothParts( input ),
    expectedExampleSolutions: [null, NO_EXPECTED_EXAMPLE_SOLUTION], // define this
    exampleInputPath: `${__dirname}/example-input`,
    fullInputPath: `${__dirname}/full-input`
});
