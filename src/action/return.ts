import type { Action } from "./action";
import { actionTable } from "../core/table";
import type { Expression } from "../expression";
import { Kind } from "../runtime/block";
import { Environment } from "../runtime/environment";
import * as Index from "../core/indexes";
import * as Keyword from "../core/keywords";

export class Return implements Action {
  public readonly hasExplicitValue: boolean;
  public readonly expr?: Expression;
  constructor(...args: Expression[]) {
    if (args.length === 0) {
      this.hasExplicitValue = false;
    } else {
      this.hasExplicitValue = true;
      this.expr = args[0];
    }
  }

  execute(env: Environment): void {
    env.returnedValue = env.evaluate(this.expr);
    while (true) {
      const block = env.blocks.at(-1)!;
      switch (block.kind) {
        case Kind.Call:
          block.didExit(env);
          return;
        default:
          env.blocks.pop();
          continue;
      }
    }
  }
}

actionTable.set(Keyword.Action.Return, (stmt, exprParser) => {
  if (stmt.length <= Index.Return.Expr) {
    return new Return();
  } else {
    const expr = exprParser.readExpr(stmt[Index.Return.Expr]);
    return new Return(expr);
  }
});
