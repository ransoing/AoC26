import { exit } from 'process';
import { readTextFile } from './util/parse';

export const NO_EXPECTED_EXAMPLE_SOLUTION = 'no expected example solution provided';

interface partConfig {
    solver: (input: string) => any;
    expectedExampleSolution: any;
    exampleInputPath: string;
    fullInputPath: string;
}

interface dualPartConfig {
    solver: (input: string) => [any, any];
    expectedExampleSolutions: [any, any];
    exampleInputPath: string;
    fullInputPath: string;
}

/** Outputs answers to the console */
export function outputAnswersIndividually( config: {part1: partConfig, part2?: partConfig} ) {
    [ config.part1, config.part2 ].forEach( (part, i) => {
        // if the part isn't defined, or if the expected solution is null, skip it
        if ( part ) {
            if ( part.expectedExampleSolution == null ) {
                console.log( `Not running Part ${i + 1} - no expected example solution provided` );
                return;
            }

            if ( part.expectedExampleSolution !== NO_EXPECTED_EXAMPLE_SOLUTION ) {
                // solve using the example input
                const exampleInput = readTextFile( part.exampleInputPath );
                let solved = clockSolution<any>( () => part.solver(exampleInput) );
                console.log( `Part ${i + 1} (example input) \truntime: ${solved.displayedTime}    \tsolution:`, solved.solution );
                // bail if the example solution is incorrect
                if ( solved.solution !== part.expectedExampleSolution ) {
                    console.error('\x1b[41m%s\x1b[0m', ` Error in part ${i + 1} example - expected ${part.expectedExampleSolution}, got ${solved.solution} ` );
                    exit();
                }
            }

            // solve using the full input
            const fullInput = readTextFile( part.fullInputPath );
            let solved = clockSolution<any>( () => part.solver(fullInput) );
            console.log( `Part ${i + 1} (full input) \truntime: ${solved.displayedTime}    \tsolution:`, solved.solution );
        }
    });
}

/** runs a function that outputs the answers to both part 1 and part 2, as a two-element array */
export function outputAnswersTogether( config: dualPartConfig ) {
    // find the solutions for both parts, for the example input, then for the full input
    
    let answers: ReturnType<typeof clockSolution<[any, any]>>;
    const outputStuff = ( label: string, inputPath: string ) => {
        const input = readTextFile( inputPath );
        answers = clockSolution<[any, any]>( () => config.solver(input) );
        console.log( `${label} input \truntime: ${answers.displayedTime}` );
        console.log( `Part 1 solution:`, answers.solution[0] );
        console.log( `Part 2 solution:`, answers.solution[1] );
    };
    // solve using the example input
    outputStuff( 'Example', config.exampleInputPath );
    // bail if the example solution is incorrect
    answers.solution.forEach( (solution, i) => {
        if ( config.expectedExampleSolutions[i] !== NO_EXPECTED_EXAMPLE_SOLUTION && answers.solution[i] !== config.expectedExampleSolutions[i] ) {
            console.error('\x1b[41m%s\x1b[0m', ` Error in part ${i + 1} example - expected ${config.expectedExampleSolutions[i]}, got ${answers.solution[i]} ` );
            exit();
        }
    });

    // solve using the full input
    outputStuff( 'Full', config.fullInputPath );
}

function clockSolution<T>( solver: () => T ) {
    const start = performance.now();
    const solution = solver();
    let ms = performance.now() - start;
    ms = Math.round( ms * 100 ) / 100;
    const displayedTime = ms > 999 ? ( ms / 1000 ).toString() + ' s' : ms.toString() + ' ms'
    return { displayedTime, solution };
}
