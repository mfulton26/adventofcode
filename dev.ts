import { lstat } from "node:fs/promises";
import { createServer } from "node:http";
import { join } from "node:path";

import { build } from "vite-plus";

async function bundleEntry(entry: string): Promise<string> {
  const result = await build({
    configFile: false,
    logLevel: "silent",
    build: {
      write: false,
      minify: false,
      target: "esnext",
      lib: {
        entry,
        formats: ["es"],
        fileName: () => "solve.js",
      },
      rolldownOptions: {
        output: {
          codeSplitting: false,
        },
      },
    },
  });
  const output = Array.isArray(result) ? result[0] : result;
  if (!("output" in output)) {
    throw new Error(`Expected RollupOutput for ${entry}`);
  }
  const chunk = output.output.find((item) => item.type === "chunk");
  if (!chunk) {
    throw new Error(`No output chunk produced for ${entry}`);
  }
  return chunk.code;
}

const solveCode = await bundleEntry(join(import.meta.dirname, "www/solve.ts"));

const unimplementedSolveCode = /* JavaScript */ `\
export default function solve() { throw new Error("unimplemented"); }
`;

type PromiseOrNot<T> = Promise<T> | T;

const urlPatterns = new Map<
  URLPattern,
  (
    result: URLPatternResult,
  ) => PromiseOrNot<Record<string, (result: URLPatternResult) => PromiseOrNot<BodyInit>> | null>
>()
  .set(new URLPattern({ pathname: "/solve.js" }), () => ({ GET: () => solveCode }))
  .set(
    new URLPattern({ pathname: "/:year/day/:day/part/:part/solve.js" }),
    async ({
      pathname: {
        groups: { year, day, part },
      },
    }) => {
      const path = `./${year}/day/${day}/part/${part}/solve.ts`;
      try {
        await lstat(path);
      } catch {
        return null;
      }
      return {
        GET: () => bundleEntry(join(import.meta.dirname, path)),
      };
    },
  );

const server = createServer(async (req, res) => {
  try {
    const baseURL = `http://${req.headers.host ?? "localhost"}`;
    for (const [urlPattern, createResource] of urlPatterns) {
      const result = urlPattern.exec(req.url ?? "/", baseURL);
      if (result === null) continue;
      const resource = await createResource(result);
      const headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": resource ? Object.keys(resource).join() : "GET,OPTIONS",
        "Content-Type": "text/javascript",
      };
      if (resource === null) {
        res.writeHead(200, headers);
        res.end(unimplementedSolveCode);
        return;
      }
      const { method = "GET" } = req;
      if (method === "OPTIONS") {
        res.writeHead(204, "No Content", headers);
        res.end();
        return;
      }
      if (!Object.hasOwn(resource, method)) {
        res.writeHead(405, "Method Not Allowed", headers);
        res.end();
        return;
      }
      const { [method]: handler } = resource;
      res.writeHead(200, headers);
      res.end(await handler(result));
      return;
    }
    res.writeHead(404, "Not Found", {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "text/plain",
    });
    res.end("Not Found");
    return;
  } catch (e) {
    try {
      console.error("failed to handle request", e);
    } finally {
      console.error("failed to handle request and failed to log exception");
    }
    res.writeHead(500, "Internal Server Error", { "Content-Type": "text/plain" });
    res.end("Internal Server Error");
    return;
  }
});

server.listen(3000, () => {
  const addr = server.address();
  const port = typeof addr === "string" ? addr : addr?.port;
  console.log(`import("http://localhost:${port}/solve.js");`);
});
