import { test } from "vite-plus/test";
import { runTest } from "./testCases/runner";

test("Call the method of an array", () => {
  runTest("method.js");
});
