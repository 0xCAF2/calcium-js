import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("Conditional statements", () => {
  runTest("conditional.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("results")).toEqual([false, true, true, false, false, true]);
  });
});
