import { readFile } from "node:fs/promises";
import solve from "./solve.js";

const input = await readFile(process.argv[2] ?? new URL("./input", import.meta.url), "utf8");
for await (const answer of solve(input)) console.log(answer);
