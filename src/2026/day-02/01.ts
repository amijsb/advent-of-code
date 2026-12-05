import { readFileSync } from "fs";

export const getInput = (file: string) => {
  const fileContent = readFileSync(file, "utf-8");
  return fileContent.split("");
};

// The waypoints appear in a repeating pattern of six colors:
// red (r), orange (o), yellow (y), green (g), blue (b), and violet (v)
const waypoints = ["r", "o", "y", "g", "b", "v"];

const rearrangeProgram = (program: string[], sequence: string[]) => {
  const options = new Set(program);
  const order = new Map();

  [...options].forEach((value) => {
    const index = sequence.indexOf(value);

    const steps = index === 0 ? sequence.length : index;
    order.set(value, steps);
  });

  const sortedEntries = [...order.entries()].sort((a, b) => b[1] - a[1]);
  const instruction = sortedEntries[0][0];

  const lastIndex = program.lastIndexOf(instruction);
  program.splice(lastIndex, 1);

  return [instruction, ...program];
};

export const moveRobot = (input: string[], rearrange = false) => {
  let sequence = waypoints;
  let program = input;
  let distance = 0;

  while (program.length > 0) {
    if (rearrange) program = rearrangeProgram(program, sequence);
    const instruction = program[0];

    const index = sequence.indexOf(instruction);
    const steps = index === 0 ? sequence.length : index;

    sequence = [...sequence.slice(index), ...sequence.splice(0, index)];
    program.shift();
    distance += steps;
  }

  return distance;
};

export const part01 = (file: string) => {
  const input = getInput(file);

  return moveRobot(input);
};
