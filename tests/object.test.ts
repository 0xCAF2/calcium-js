import { test } from "vite-plus/test";
import { runTest } from "./testCases/runner";

test("Create and modify an object", () => {
  runTest("object.js");
});
