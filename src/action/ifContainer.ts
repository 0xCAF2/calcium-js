import type { Action } from "./action";
import { actionTable } from "../core/table";
import { Block, Kind, Result } from "../runtime/block";
import { Environment } from "../runtime/environment";
import * as Keyword from "../core/keywords";

/**
 * a parent block of `If`, `ElseIf` and `Else`.
 */
export class IfContainer implements Action {
  execute(env: Environment): void {
    const block = new Block(
      Kind.IfContainer,
      env.address,
      () => true,
      (env) => {
        env.address.shift(-1);
        return Result.Shifted;
      },
    );
    block.willEnter(env);
  }
}

actionTable.set(Keyword.Action.IfContainer, () => {
  return new IfContainer();
});
