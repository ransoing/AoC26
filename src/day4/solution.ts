import { sum } from 'lodash';
import { outputAnswersIndividually } from '../output-answers';

function solve( input: string, removeNewlines = false ) {
    if ( removeNewlines ) {
        input = input.replace( /\n/g, '' );
    }
    const lines = input.split( '\n' ).map( l => l.split('') );

    return sum(
        lines.map( (steps, l) => {
            // try pattern lengths, starting with a length equal to the number of unique letters in the line, up to the length of the line,
            // stopping as soon as we find one that works
            for ( let patternLength = 1; patternLength <= steps.length; patternLength++ ) {
                // for each index in the segment, look at the rest of the line to see if that index would have to match more than one letter
                // when the segment repeats. Use a function for easier control statements (one single `return` in case of failure)
                if ( (() => {
                    for ( let j = 0; j < patternLength; j++ ) {
                        let letterToMatch = steps[j];
                        for ( let k = j + patternLength; k < steps.length; k += patternLength ) {
                            letterToMatch = letterToMatch === '?' ? steps[k] : letterToMatch;
                            if ( steps[k] !== '?' && steps[k] !== letterToMatch ) {
                                // this segment doesn't work, so we can move on to the next one.
                                return false;
                            }
                        }
                    }
                })() === undefined ) {
                    return patternLength;
                }
            }
        })
    );
}

outputAnswersIndividually({
    part1: {
        solver: ( input: string ) => solve( input ),
        expectedExampleSolution: 16,
        exampleInputPath: `${__dirname}/example-input`,
        fullInputPath: `${__dirname}/full-input`
    },
    part2: {
        solver: ( input: string ) => solve( input, true ),
        expectedExampleSolution: 16,
        exampleInputPath: `${__dirname}/example-input-2`,
        fullInputPath: `${__dirname}/full-input`
    }
});

