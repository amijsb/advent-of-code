import { getInput, moveRobot } from "./01";

export const part02 = (file: string) => {
  const input = getInput(file);

  // some weird bug with this boolean messes up the answer
  // if you hardcode it in the moveRobot function it works ...
  return moveRobot(input, true);
};
