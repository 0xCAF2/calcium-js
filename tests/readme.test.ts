import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("The sample code in README", () => {
  runTest("readme.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
  });
});
