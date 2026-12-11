import { expect, test } from "vite-plus/test";
import { Status } from "../src";
import { runTest } from "./testCases/runner";
import { convertJsToCalcium } from "./testCases/fileReader";

test("call after end", () => {
  runTest("callAfterEnd.js", (r) => {
    const moduleA = convertJsToCalcium("moduleA.js");
    r.loadModule("moduleA", moduleA);
    expect(r.run()).toBe(Status.Terminated);

    // Calling the function after the end statement should be allowed. For example,
    // event handlers may be called after the main code has ended.

    // call f() twice after the end statement
    const f = r.env.context.get("eventHandler") as Function;
    expect(() => f()).not.toThrow();
    expect(r.env.address.line).toBe(r.env.currentModule.length - 1);
    expect((r.env.context.get("result") as { answer: number }).answer).toBe(55);
    expect(() => f()).not.toThrow();
    expect(r.env.address.line).toBe(r.env.currentModule.length - 1);
    expect((r.env.context.get("result") as { answer: number }).answer).toBe(55);
  });
});
