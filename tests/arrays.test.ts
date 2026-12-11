import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("Array operations", () => {
  runTest("arrays.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("result")).toEqual([8, [1, 2, 7]]);
  });
});
