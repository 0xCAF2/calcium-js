import { test } from "vite-plus/test";
import { runTest } from "./testCases/runner";

test("Unary operators", () => {
  runTest("unaryOperators.js");
});
