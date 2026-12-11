import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("Unary operators", () => {
  runTest("unaryOperators.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("result")).toEqual([-73, 74, 74, "number", 75]);
  });
});
