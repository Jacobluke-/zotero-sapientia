import process from "node:process";
import { Build, Config, Test } from "zotero-plugin-scaffold";

const command = process.argv[2];
if (command !== "build" && command !== "test") {
  throw new Error("Expected a scaffold command: build or test");
}

process.env.NODE_ENV = command === "build" ? "production" : "test";
const Runner = command === "build" ? Build : Test;
const runner = new Runner(await Config.loadConfig());
process.on("SIGINT", () => runner.exit());
await runner.run();
