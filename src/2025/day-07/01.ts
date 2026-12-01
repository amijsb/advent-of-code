import { readFileSync } from "fs";

export const getInput = (file: string) => {
  const fileContent = readFileSync(file, "utf-8");
  return fileContent.split("\n").map((line) => line.split(""));
};

const space = ".";
const entryPoint = "S";

type Coordinate = { x: number; y: number };

const updateTimelines = (timelines: Map<string, number>, x: number, y: number, count: number) => {
  const coordinates = `x:${x},y:${y}`;

  if (!timelines.has(coordinates)) {
    timelines.set(coordinates, count);
  } else {
    const existingCount = timelines.get(coordinates)!;
    timelines.set(coordinates, existingCount + count);
  }

  return timelines;
};

export const splitBeam = (map: string[][]) => {
  const visited = new Set<string>();

  let splits = 0;
  let answer = 0;

  const startY = map.findIndex((row) => row.includes(entryPoint));
  const startX = map[startY].findIndex((position) => position === entryPoint);

  let timelines = new Map<string, number>([[`x:${startX},y:${startY}`, 1]]);
  let beam: Coordinate[] = [{ x: startX, y: startY }];

  while (beam.length > 0) {
    let { x, y } = beam.pop()!;
    let count = timelines.get(`x:${x},y:${y}`)!;

    if (visited.has(`x:${x},y:${y + 1}`)) continue;

    if (y + 1 > map.length - 1) {
      answer += count;
      continue;
    }

    if (map[y + 1][x] === space) {
      beam.push({ x, y: y + 1 });

      visited.add(`x:${x},y:${y + 1}`);
      timelines = updateTimelines(timelines, x, y + 1, count);

      continue;
    }

    splits += 1;

    visited.add(`x:${x + 1},y:${y + 1}`);
    visited.add(`x:${x - 1},y:${y + 1}`);

    timelines = updateTimelines(timelines, x + 1, y + 1, count);
    timelines = updateTimelines(timelines, x - 1, y + 1, count);

    beam.push({ x: x + 1, y: y + 1 }, { x: x - 1, y: y + 1 });
  }

  console.log(timelines);

  return { splits };
};

export const part01 = (file: string) => {
  const input = getInput(file);

  const { splits } = splitBeam(input);
  return splits;
};
