import { expect, test } from "vite-plus/test";
import { Status } from "../src";
import { runTest } from "./testCases/runner";

test("define external function and run", () => {
  runTest("defineExternalFunc.js", (r) => {
    r.defineExternalFunction("increment", (x: number) => x + 1);
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("result")).toBe(43);
  });
});
