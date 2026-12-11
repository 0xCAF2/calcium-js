import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("array with call", async () => {
  runTest("arrayWithCall.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("arr")).toEqual([1, 2, 3, 4, 11, 5]);
  });
});
