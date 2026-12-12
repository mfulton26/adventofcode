#!/usr/bin/env node

import { mkdir, lstat, readFile, readdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { styleText, parseArgs } from "node:util";
import { Worker } from "node:worker_threads";

import prettyMs from "pretty-ms";

import { alphanumericalCompareFn } from "#lib/alphanumeric.ts";
import { formatAnswer } from "#lib/harness.ts";
import type { InputData, OutputData } from "./worker.ts";

const defaultBaseUrl = "https://adventofcode.com";

if (import.meta.main) {
  await main();
}

async function main() {
  const {
    values: { h, help, ["dot-letter-parsing"]: dotLetterParsing },
    positionals: [command, ...args],
  } = parseArgs({
    args: process.argv.slice(2),
    options: {
      h: { type: "boolean", short: "h" },
      help: { type: "boolean" },
      "dot-letter-parsing": {
        type: "boolean",
        default: true,
        allowNegative: true,
      },
    },
    allowPositionals: true,
  });

  if (h || help) {
    console.log(getHelp(command));
    return;
  }

  try {
    switch (command) {
      case "solve":
        await solve(args.length ? args.map(String) : ["."], {
          dotLetterParsing,
        });
        break;
      default:
        console.error(`Unrecognized subcommand: ${command}\n\n${getHelp()}`);
        process.exitCode = 1;
    }
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    console.error(`${styleText(["bold", "red"], "error")}: ${error.message}`);
    process.exitCode = 1;
  }
}

function getHelp(command?: string) {
  switch (command) {
    case "solve":
      return `USAGE:
    aoc solve [OPTIONS] [files]...

ARGS:
    <files>...
            List of file names to run

OPTIONS:
    -h, --help
            Print help information

        --no-dot-letter-parsing
            Disable automatic dot letter answer recognition parsing.`;
    default:
      return `USAGE:
    aoc <SUBCOMMAND>

OPTIONS:
    -h, --help
            Print help information

SUBCOMMANDS:
    solve
            Solve puzzles

ENVIRONMENT VARIABLES:
    AOC_BASE_URL    Default to ${defaultBaseUrl}
    AOC_CACHE_DIR   Set the cache directory
                    Defaults to ~/.aoc/cache
    AOC_CONFIG_DIR  Set the config directory
                    Defaults to ~/.aoc
    AOC_SESSION     The session value to send in cookies for authentication
                    Will be read from $AOC_CONFIG_DIR/session if not specified`;
  }
}

async function solve(
  paths: Iterable<string>,
  { dotLetterParsing = true } = {},
) {
  const session = await getSession();
  const cachePath = process.env.AOC_CACHE_DIR ??
    join(homedir(), ".aoc", "cache");

  const totalStart = performance.now();
  let solved = 0;

  const moduleNames: string[] = [];
  const groupsByModuleName = new Map<string, Record<string, string>>();
  for (const path of new Set(paths)) {
    const fileInfo = await lstat(path);
    for await (
      const entry of fileInfo.isFile() ? [{ path }] : walk(path)
    ) {
      const moduleName = `./${entry.path}`;
      const match = /(?<year>\d{4})\D+(?<day>\d{1,2})/.exec(entry.path);
      if (match?.groups === undefined) {
        console.log(styleText("gray", `puzzle year and day not found in ${moduleName}`));
        continue;
      }
      moduleNames.push(moduleName);
      groupsByModuleName.set(moduleName, match.groups);
    }
  }

  moduleNames.sort(alphanumericalCompareFn);

  for (const moduleName of new Set(moduleNames)) {
    const { year, day } = groupsByModuleName.get(moduleName)!;
    const input = await getInput(year, day, session, cachePath);
    const worker = new Worker(new URL("./worker.ts", import.meta.url));
    try {
      const { promise, resolve, reject } = Promise.withResolvers<unknown>();
      worker.on("message", ({ key, value }: OutputData) => {
        if (key === "answer") resolve(value);
        else reject(value);
      });
      worker.on("error", reject);
      worker.on("messageerror", (cause) =>
        reject(new Error("failed to receive message from worker", { cause }))
      );
      console.log(styleText("gray", `running solve from ${moduleName}`));
      worker.postMessage({ input, moduleName } satisfies InputData);
      const start = performance.now();
      const answer = await promise;
      const end = performance.now();
      console.log(
        formatAnswer(answer, { dotLetterParsing }),
        formatDuration(end - start),
      );
      if (answer !== undefined) solved++;
    } catch (error) {
      console.error(error);
    } finally {
      await worker.terminate();
    }
  }

  console.log(`\n${solved} solved ${formatDuration(performance.now() - totalStart)}\n`);
}

async function* walk(directory: string): AsyncGenerator<{ path: string }> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      yield* walk(path);
    } else if (entry.isFile() && /solve\.(js|ts)$/.test(entry.name)) {
      yield { path };
    }
  }
}

async function getSession() {
  const result = process.env.AOC_SESSION;
  if (result !== undefined) return result;
  const configPath = process.env.AOC_CONFIG_DIR ?? join(homedir(), ".aoc");
  const sessionPath = join(configPath, "session");
  try {
    return await readFile(sessionPath, "utf8");
  } catch {
    const prompt = createInterface({ input: process.stdin, output: process.stdout });
    let session: string;
    try {
      session = await prompt.question("session cookie value:");
    } finally {
      prompt.close();
    }
    await mkdir(configPath, { recursive: true });
    await writeFile(sessionPath, session);
    return session;
  }
}

async function getInput(
  year: string,
  day: string,
  session: string,
  cachePath: string,
) {
  const inputPathname = `${year}/day/${day}/input`;
  const inputCachePath = join(cachePath, session, inputPathname);
  try {
    return await readFile(inputCachePath, "utf8");
  } catch {
    const response = await fetch(
      new URL(inputPathname, process.env.AOC_BASE_URL ?? defaultBaseUrl),
      { headers: { cookie: `session=${session}` } },
    );
    const text = await response.text();
    if (!response.ok) throw new Error(text);
    const result = text.replaceAll(/^\n|\n$/g, "");
    try {
      await mkdir(dirname(inputCachePath), { recursive: true });
      await writeFile(inputCachePath, result);
    } catch (error) {
      console.warn("failed to cache input", error);
    }
    return result;
  }
}

function formatDuration(milliseconds: number) {
  return styleText(
    "gray",
    `(${prettyMs(milliseconds, formatDuration.prettyMsOptions)})`,
  );
}
formatDuration.prettyMsOptions = Object.freeze({
  formatSubMilliseconds: true,
  unitCount: 1,
});
