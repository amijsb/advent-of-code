import { readFileSync } from "fs";
import { outOfBounds } from "../../../helpers/out-of-bounds";

export const getInput = (file: string) => {
  const fileContent = readFileSync(file, "utf-8");
  return fileContent.split("\n").map((row) => row.split(""));
};

export const tree = "#";
export const ground = ".";

export const treeCoordinates = (forest: string[][]) =>
  forest
    .flatMap((row, y) => row.map((unit, x) => (unit === tree ? `${x},${y}` : null)))
    .filter((value) => value !== null);

const searchForest = (trees: string[], forest: string[][]) => {
  const maxX = forest[0].length - 1;
  const maxY = forest.length - 1;

  let squares = 0;

  while (trees.length > 0) {
    const currentPosition = trees.shift()!;
    let [x, y] = currentPosition.split(",").map(Number);
    let difference = 0;

    while (true) {
      x++;
      y++;
      difference++;

      if (outOfBounds(x, y, maxX, maxY)) break;
      if (forest[y][x] === ground) continue;
      if (forest[y][x - difference] === tree && forest[y - difference][x] === tree) squares++;
    }
  }

  return squares;
};

export const part01 = (file: string) => {
  const input = getInput(file);
  const trees = treeCoordinates(input);

  return searchForest(trees, input);
};
