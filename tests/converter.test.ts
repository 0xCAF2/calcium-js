import { expect, test } from "vite-plus/test";
import { Runtime, Status } from "../src";
import { convert } from "../src/tool";
import { openJsFile } from "./testCases/fileReader";

test("Convert JavaScript to Calcium", () => {
  const source = openJsFile("hello.js");
  const code = convert(source);
  const runtime = new Runtime(code, {
    canAccessWindow: false,
    enableGlobal: true,
  });
  expect(runtime.run()).toBe(Status.Terminated);
});
