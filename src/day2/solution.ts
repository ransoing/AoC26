import { outputAnswersIndividually } from '../output-answers';

function solve( input: string, reorderSteps = false ) {
    // convert all waypoint labels 'roygbv' to numbers 0-5. We mostly need to know how many cycles of 6 the robot travels (plus how far the
    // robot traveled in the final cycle), and we can find when a complete cycle of 6 has been traveled by looking at when one number is the
    // same or less than the previous number.
    // The robot's initial position is at 0, so prepend that to the array.
    const steps = [0].concat( input.split( '' ).map( label => 'roygbv'.indexOf(label) ) );

    if ( reorderSteps ) {
        // to make the robot travel the maximum distance, group like steps together, in the order 'rvbgyo', or [0, 5, 4, 3, 2, 1]
        const stepOrder = [0, 5, 4, 3, 2, 1];
        steps.sort( (a, b) => stepOrder.indexOf(a) - stepOrder.indexOf(b) );
    }

    return steps.reduce( (cycles, step, i) => {
        return ( i > 0 && step <= steps[i - 1] ) ? cycles + 1 : cycles;
    }, 0 ) * 6 + steps[steps.length - 1];
}

outputAnswersIndividually({
    part1: {
        solver: ( input: string ) => solve( input ),
        expectedExampleSolution: 30,
        exampleInputPath: `${__dirname}/example-input`,
        fullInputPath: `${__dirname}/full-input`
    },
    part2: {
        solver: ( input: string ) => solve( input, true ),
        expectedExampleSolution: 103,
        exampleInputPath: `${__dirname}/example-input-2`,
        fullInputPath: `${__dirname}/full-input`
    }
});
