import { expect, test } from "vite-plus/test";
import { runTest } from "./testCases/runner";
import { Status } from "../src";

test("Use declared 'new' operator", () => {
  runTest("new.js", (r) => {
    expect(r.run()).toBe(Status.Terminated);
    expect(r.env.context.get("result")).toBe("2026-12-11");
  });
});
