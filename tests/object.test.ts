import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("Create and modify an object", () => {
  runTest("object.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("result")).toEqual(["test", 42, "newValue", "newValue2"]); // Replace "expectedResult" with the actual expected result
  });
});
