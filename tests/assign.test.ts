import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("Assign and reference variables", () => {
  runTest("assign.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("x")).toBe(42);
  });
});
