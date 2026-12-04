import type { Action } from ".";
import { actionTable } from "../core/table";
import type { Expression, Reference } from "../expression";
import { Environment } from "../runtime/environment";
import * as Element from "../runtime/element";
import * as Index from "../core/indexes";
import * as Keyword from "../core/keywords";

export class Assignment implements Action {
  constructor(
    public readonly lhs: Reference,
    public readonly rhs: Expression,
  ) {}

  execute(env: Environment): void {
    const rhsValue = env.evaluate(this.rhs);
    this.lhs.assign(rhsValue, env);
  }
}

actionTable.set(Keyword.Action.Assign, (stmt, exprParser) => {
  const lhs = exprParser.readRef(stmt[Index.Assign.Lhs] as Element.Reference);
  const rhs = exprParser.readExpr(stmt[Index.Assign.Rhs] as Element.Any);
  return new Assignment(lhs, rhs);
});
