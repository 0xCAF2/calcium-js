import { Environment } from "../runtime/environment";
import type { Action } from "./action";
import { Block, Kind, Result } from "../runtime/block";

/**
 * a base class for `If`, `ElseIf` and `Else` actions
 */
export abstract class Conditional implements Action {
  execute(env: Environment): void {
    if (this.isSatisfied(env)) {
      const block = new Block(
        Kind.IfOrElseIfOrElse,
        env.address,
        () => true,
        (env) => {
          env.address.shift(-2); // the indent is now same as IfContainer action
          env.blocks.pop(); // therefore the IfContainer block will be popped here
          return Result.Jumpped;
        },
      );
      block.willEnter(env);
    }
  }

  /**
   * a template method that returns whether the condition is satisfied
   * @param env
   */
  abstract isSatisfied(env: Environment): boolean;
}
