import { test } from "vite-plus/test";
import { runTest } from "./testCases/runner";

test("The sample code in README", () => {
  runTest("readme.js");
});
