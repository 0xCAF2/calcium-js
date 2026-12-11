import { runTest } from "./testCases/runner";
import { expect, test } from "vite-plus/test";
import { Status } from "../src";

test("call function with argument which has a variable in literal", () => {
  runTest("callWithVarInLiteral.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("result")).toBe(true);
  });
});
