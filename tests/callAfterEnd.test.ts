import { expect, test } from "vite-plus/test";
import { Runtime, Status } from "../src";

test("call after end", () => {
  const code = `[
    [1, [], "function", "g", []],
    [2, [], "//"],
    [1, [], "function", "f", []],
    [2, [], "expr", ["call", ["var", "g"], []]],
    [2, [], "//"],
    [1, [], "end"]
  ]`;
  const runtime = new Runtime(code, {
    canAccessWindow: false,
    enableGlobal: true,
  });
  expect(runtime.run()).toBe(Status.Terminated);

  // Calling the function after the end statement should be allowed. For example,
  // event handlers may be called after the main code has ended.

  // call f() twice after the end statement
  const f = runtime.env.context.get("f") as Function;
  expect(() => f()).not.toThrow();
  expect(runtime.env.address.line).toBe(2);
  expect(() => f()).not.toThrow();
  expect(runtime.env.address.line).toBe(2);
});
