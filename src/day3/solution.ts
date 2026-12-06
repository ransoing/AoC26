import { outputAnswersTogether } from '../output-answers';
import { parseAsXyGrid } from '../util/grid';
import { indexesOfEvery } from '../util/grid';

function solveBothParts( input: string ): [any, any] {
    const grid = parseAsXyGrid( input );
    // find the y-positions of every '#' in each row
    const treeYs = grid.map( row => indexesOfEvery('#', row).flat() ); // keyed by treeX

    let rightAngleSquares = 0;
    let totalSquares = 0;

    grid.forEach( (row, x) => {
        treeYs[x].forEach( treeY => {
            for ( let x2 = x; x2 < grid.length; x2++ ) {
                for ( let y2Index = 0; y2Index < treeYs[x2].length; y2Index++ ) {
                    const y2 = treeYs[x2][y2Index];
                    if ( y2 > treeY ) {
                        const diffX = x2 - x;
                        const diffY = y2 - treeY;
                        if ( grid[x + diffY]?.[treeY - diffX] === '#' && grid[x + diffY + diffX]?.[treeY - diffX + diffY] === '#' ) {
                            if ( x === x2 ) {
                                rightAngleSquares++;
                            }
                            totalSquares++;
                        }
                    }
                }
            }
        });
    });

    return [ rightAngleSquares, totalSquares ];
}

outputAnswersTogether({
    solver: ( input: string ) => solveBothParts( input ),
    expectedExampleSolutions: [2, 3],
    exampleInputPath: `${__dirname}/example-input`,
    fullInputPath: `${__dirname}/full-input`
});
