import { test } from "vite-plus/test";
import { runTest } from "./testCases/runner";

test("Redeclare 'new' operator", () => {
  runTest("new.js");
});
