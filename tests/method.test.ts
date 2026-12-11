import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("Call the method of an array", () => {
  runTest("method.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("result")).toEqual([2, 4, 6, 8, 10]);
  });
});
