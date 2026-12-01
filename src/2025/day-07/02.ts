import { getInput, splitBeam } from "./01";

const getTimelines = (splitters: Map<string, string[]>) => {
  const timelines: string[][] = [];

  const endpoints: string[] = [];

  splitters.forEach((children, key) => {
    if (!children.length) endpoints.push(key);
    children.forEach((child) => {
      timelines.push([key, child]);
    });
  });

  endpoints.forEach((end) => {});

  console.log(splitters);

  // console.log(timelines);
};

export const part02 = (file: string) => {
  const input = getInput(file);

  const { splits } = splitBeam(input);

  return "bla";
};
