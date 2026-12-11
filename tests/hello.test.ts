import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test('Say "Hello, World."', () => {
  runTest("hello.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
  });
});
