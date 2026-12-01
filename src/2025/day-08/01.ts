import { readFileSync } from "fs";

export const getInput = (file: string) => {
  const fileContent = readFileSync(file, "utf-8");
  return fileContent.split("\n").map((line) => line.split(",").map(Number));
};

const getEuclideanDistance = (boxOne: number[], boxTwo: number[]) => {
  const [x1, y1, z1] = boxOne;
  const [x2, y2, z2] = boxTwo;

  return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2) + Math.pow(z1 - z2, 2));
};

const findClosestBox = (box: number[], boxes: number[][]) => {
  let closestBox: number[] = [];

  boxes.reduce((smallestDistance, curr) => {
    const distance = getEuclideanDistance(box, curr);

    if (distance < smallestDistance) {
      smallestDistance = distance;
      closestBox = curr;
    }

    return smallestDistance;
  }, Infinity);

  return [box, closestBox];
};

export const part01 = (file: string) => {
  const input = getInput(file);

  console.log(input[1], input.toSpliced(1, 1));

  const bla = findClosestBox(input[1], input.toSpliced(1, 1));

  console.log(bla);

  return "part-01";
};
