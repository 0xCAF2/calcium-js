import { expect, test } from "vite-plus/test";
import type { Environment, Expression } from "../src";
import { Action, Index, Keyword, Runtime, Status } from "../src";

class Print implements Action {
  constructor(public message: Expression) {}

  execute(env: Environment) {
    console.log(env.evaluate(this.message));
  }
}

test("can define custom actions on the runtime", () => {
  const runtime = new Runtime([
    [
      1,
      [],
      Keyword.Action.Assign,
      [Keyword.Reference.Variable, "x"],
      [Keyword.Expression.NumberLiteral, "73"],
    ],
    [1, [], "print", [Keyword.Reference.Variable, "x"]],
    [1, [], "end"],
  ]);

  runtime.defineAction("print", (stmt, exprParser) => {
    const firstArg = stmt[Index.Statement.FirstArg];
    console.log(firstArg);
    const messageExpr = exprParser.readExpr(firstArg);
    return new Print(messageExpr);
  });

  expect(runtime.run()).toBe(Status.Terminated);
});
