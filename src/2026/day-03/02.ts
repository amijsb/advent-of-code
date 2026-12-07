import { getInput, treeCoordinates } from "./01";
import { outOfBounds } from "../../../helpers/out-of-bounds";

const searchForest = (trees: string[], forest: string[][]) => {
  const copyTrees = [...trees];
  const maxX = forest[0].length - 1;
  const maxY = forest.length - 1;

  let squares = new Set();

  while (trees.length > 0) {
    const currentPosition = trees.shift()!;

    [currentPosition, ...trees].reduce((tree, compare) => {
      const [x, y] = tree.split(",").map(Number);
      const [cx, cy] = compare.split(",").map(Number);

      const xd = x - cx;
      const yd = y - cy;

      if (outOfBounds(cx - yd, cy + xd, maxX, maxY) || outOfBounds(x - yd, y + xd, maxX, maxY))
        return tree;

      const possibleSquare = [tree, compare, `${cx - yd},${cy + xd}`, `${x - yd},${y + xd}`];

      if (
        !copyTrees.includes(`${cx - yd},${cy + xd}`) ||
        !copyTrees.includes(`${x - yd},${y + xd}`)
      )
        return tree;

      if (
        possibleSquare.every((tree) => copyTrees.includes(tree)) &&
        new Set(possibleSquare).size === 4 &&
        !squares.has(possibleSquare.sort().join(","))
      )
        squares.add(possibleSquare.sort().join(","));

      return tree;
    });
  }

  return squares.size;
};

export const part02 = (file: string) => {
  const input = getInput(file);
  const trees = treeCoordinates(input);

  return searchForest(trees, input);
};
