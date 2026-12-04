import { test } from "vite-plus/test";
import { runTest } from "./testCases/runner";

test("Use declared 'new' operator", () => {
  runTest("new.js");
});
