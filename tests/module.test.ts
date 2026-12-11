import { expect, test } from "vite-plus/test";
import { convertJsToCalcium } from "./testCases/fileReader";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("load module and run main", () => {
  runTest("mainModule.js", (r) => {
    const moduleA = convertJsToCalcium("moduleA.js");
    const moduleB = convertJsToCalcium("moduleB.js");
    r.loadModule("moduleA", moduleA);
    r.loadModule("moduleB", moduleB);
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("result")).toBe((42 + 8) * (73 + 10));
  });
});
