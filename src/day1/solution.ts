import { outputAnswersTogether } from '../output-answers';
import { product } from '../util/math';

function solveBothParts( input: string ): [any, any] {
    const lines = input.split( '\n' );
    const counts: { [key: string]: number } = {};
    lines.forEach( id => counts[id] = counts[id] ? counts[id] + 1 : 1 );
    // sort the pairs by count and map to just the ids in descending order
    const sorted = Object.entries( counts )
    .sort( ( a, b ) => b[1] - a[1] )
    .map( ( [id] ) => parseInt(id) );
    
    // return the products of the top three and bottom three ids
    return [
        product( ...sorted.slice(0, 3) ),
        product( ...sorted.slice(-3) )
    ];
}

outputAnswersTogether({
    solver: ( input: string ) => solveBothParts( input ),
    expectedExampleSolutions: [186276, 193050],
    exampleInputPath: `${__dirname}/example-input`,
    fullInputPath: `${__dirname}/full-input`
});
