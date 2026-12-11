import type { Action } from "./action";
import { actionTable } from "../core/table";
import { InvalidContinue } from "../error";
import { Kind } from "../runtime/block";
import { Environment } from "../runtime/environment";
import * as Keyword from "../core/keywords";

export class Continue implements Action {
  execute(env: Environment): void {
    while (true) {
      const block = env.blocks.pop();
      if (block?.kind === Kind.While || block?.kind === Kind.For) {
        block.willEnter(env);
        break;
      } else if (block?.kind === Kind.IfContainer || block?.kind === Kind.IfOrElseIfOrElse) {
        env.address.shift(-1);
        continue;
      } else {
        throw new InvalidContinue();
      }
    }
  }
}

actionTable.set(Keyword.Action.Continue, () => {
  return new Continue();
});
