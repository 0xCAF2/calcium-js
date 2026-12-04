import { test } from "vite-plus/test";
import { runTest } from "./testCases/runner";

test('Say "Hello, World."', () => {
  runTest("hello.js");
});
