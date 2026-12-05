import { readFileSync } from "fs";

export const getInput = (file: string) => {
  const fileContent = readFileSync(file, "utf-8");
  return fileContent.split("\n");
};

export const getCommonIdeas = (input: string[], mostOrLeast: "most" | "least") => {
  const uniqueIds = new Map();

  input.forEach((num) => {
    let amount = 0;

    if (uniqueIds.has(num)) {
      amount = uniqueIds.get(num);
    }

    uniqueIds.set(num, amount + 1);
  });

  const sortedEntries = [...uniqueIds.entries()]
    .sort((a, b) => (mostOrLeast === "most" ? b[1] - a[1] : a[1] - b[1]))
    .slice(0, 3);
  const sortedIds = sortedEntries.flatMap((entry) => entry[0]);

  return [...sortedIds].map(Number);
};

export const part01 = (file: string) => {
  const input = getInput(file);
  const mostCommonIds = getCommonIdeas(input, "most");

  return mostCommonIds.reduce((a, b) => a * b, 1);
};
