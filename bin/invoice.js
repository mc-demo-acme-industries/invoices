#!/usr/bin/env node
// invoice <file.json>: print an invoice as plain text.
import { readFileSync } from "node:fs";
import { render } from "../src/render.js";

const file = process.argv[2];
if (!file) {
  console.error("usage: invoice <file.json>");
  process.exit(2);
}
console.log(render(JSON.parse(readFileSync(file, "utf8"))));
