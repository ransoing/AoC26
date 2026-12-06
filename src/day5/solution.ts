import { memoize, range, sum } from 'lodash';
import { outputAnswersIndividually } from '../output-answers';

let memoized: any;

function solve( input: string ) {
    memoized = memoize( findAllPossibilities, (a, b, c) => `${a}:${b}` );
    const buttons = input.replace( /\[|\]/g, '' ).split( ' ' );
    const allNums = range( 0, 3 ).reduce( (nums, pressesLeft) => {
        return mergeSets( nums, memoized(0, pressesLeft, buttons) );
    }, new Set<number>() );
    return sum( Array.from(allNums) );
}

function solve2( input: string ) {
    memoized = memoize( findAllPossibilities, (a, b, c) => `${a}:${b}` );
    const buttons = input.replace( /\[|\]/g, '' ).split( ' ' );
    let allNums = new Set<number>();
    let newNums = new Set( [ 0 ] );
    // keep pressing buttons, using new starting values, until we have run out of new starting values
    while ( newNums.size > 0 ) {
        mergeSets( allNums, newNums );
        const numsThisRound = new Set<number>();
        Array.from( newNums ).forEach( num => {
            mergeSets( numsThisRound, memoized(num, 0, buttons) );
        });
        Array.from( numsThisRound.values() ).forEach( v => {
            if ( allNums.has(v) ) {
                numsThisRound.delete( v );
            }
        });
        newNums = numsThisRound;
    }
    return sum( Array.from(allNums) );
}

function findAllPossibilities( startingValue: number, numPressesLeft: number, availableButtons: string[] ): Set<number> {
    const outputNums = new Set<number>();
    availableButtons.forEach( button => {
        const newValue = pressButton( startingValue, button );
        outputNums.add( newValue );
        if ( numPressesLeft > 0 ) {
            const subsetNums = memoized( newValue, numPressesLeft - 1, availableButtons ) as Set<number>;
            mergeSets( outputNums, subsetNums );
        }
    });
    return outputNums;
}

/** Adds the values from set2 to set1. Modifies set1 and returns it */
function mergeSets( set1: Set<any>, set2: Set<any> ): Set<any> {
    Array.from( set2.values() ).forEach( set2Value => set1.add(set2Value) );
    return set1;
}

function pressButton( value: number, button: string ): number {
    let match: RegExpMatchArray;
    let newValue: number;
    if ( button.match(/^\d+$/) ) {
        newValue = parseInt( value === 0 ? button : value.toString() + button );
    } else if ( button.match(/^\*\d+$/) ) {
        newValue = value * parseInt( button.substring(1) );
    } else if ( button.match(/^\/\d+$/) ) {
        newValue = Math.floor( value / parseInt(button.substring(1)) );
    } else if ( match = button.match(/^(\d)->(\d)$/) ) {
        newValue = parseInt( value.toString().replace( new RegExp(match[1], 'g'), match[2] ) );
    } else if ( button === 'oct' ) {
        newValue = parseInt( value.toString(8) );
    } else if ( button === 'bksp' ) {
        const valueString = value.toString();
        newValue = valueString.length === 1 ? 0 : parseInt( valueString.substring(0, valueString.length - 1) );
    } else {
        throw new Error( `invalid button: ${button}` );
    }
    // don't allow the display to exceed 4 digits
    return newValue.toString().length > 4 ? value : newValue;
}

outputAnswersIndividually({
    part1: {
        solver: ( input: string ) => solve( input ),
        expectedExampleSolution: 4268,
        exampleInputPath: `${__dirname}/example-input`,
        fullInputPath: `${__dirname}/full-input`
    },
    part2: {
        solver: ( input: string ) => solve2( input ),
        expectedExampleSolution: 35332647,
        exampleInputPath: `${__dirname}/example-input`,
        fullInputPath: `${__dirname}/full-input`
    }
});
