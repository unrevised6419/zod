// installs an es5 lib replacement whose Error declares narrower name and stack
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const lib = readFileSync(createRequire(import.meta.url).resolve("typescript/lib/lib.es5.d.ts"), "utf8");
const original = "interface Error {\n    name: string;\n    message: string;\n    stack?: string;\n}";
if (!lib.includes(original)) throw new Error("lib.es5.d.ts no longer declares Error as expected");

const dir = new URL("./node_modules/@typescript/lib-es5/", import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL("package.json", dir), JSON.stringify({ name: "@typescript/lib-es5", types: "index.d.ts" }));
writeFileSync(
  new URL("index.d.ts", dir),
  lib.replace(
    original,
    `type ErrorName = string & { readonly __brand: "ErrorName" };
type StackTrace = string & { readonly __brand: "StackTrace" };
interface Error {
    name: ErrorName;
    message: string;
    stack?: StackTrace;
}`
  )
);
