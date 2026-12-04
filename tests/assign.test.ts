import { test } from "vite-plus/test";
import { runTest } from "./testCases/runner";

test("Assign and reference variables", () => {
  runTest("assign.js");
});
