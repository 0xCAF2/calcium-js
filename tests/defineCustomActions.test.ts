import { expect, test } from "vite-plus/test";
import { Action, Environment, Index, Runtime, Status } from "../src";

class Print implements Action {
  constructor(public message: string) {}

  execute(env: Environment) {
    console.log(this.message);
  }
}

test("can define custom actions on the runtime", () => {
  const runtime = new Runtime([
    [1, [], "print", "test."],
    [1, [], "end"],
  ]);

  runtime.env.parser.table.set("print", (stmt) => {
    return new Print(stmt[Index.Statement.FirstArg]);
  });

  expect(runtime.run()).toBe(Status.Terminated);
});
