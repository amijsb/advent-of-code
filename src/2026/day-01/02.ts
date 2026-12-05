import { getCommonIdeas, getInput } from "./01";

export const part02 = (file: string) => {
  const input = getInput(file);
  const mostCommonIds = getCommonIdeas(input, "least");

  return mostCommonIds.reduce((a, b) => a * b, 1);
};
