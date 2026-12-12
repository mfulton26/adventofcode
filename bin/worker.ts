import { parentPort } from "node:worker_threads";
import { getSolveFn } from "#lib/harness.ts";

export interface InputData {
  input: string;
  moduleName: string;
}

export interface OutputData {
  key: "answer" | "error";
  value: unknown;
}

const port = parentPort;
if (port === null) {
  throw new Error("worker must be started as a worker thread");
}

port.on("message", async ({ input, moduleName }: InputData) => {
  try {
    const solve = await getSolveFn(`.${moduleName}`);
    if (solve === undefined) {
      throw Error(`no default exported function found in ${moduleName}`);
    }
    const answer = await solve(input);
    port.postMessage({ key: "answer", value: answer } satisfies OutputData);
  } catch (error) {
    port.postMessage({ key: "error", value: error } satisfies OutputData);
  }
});
