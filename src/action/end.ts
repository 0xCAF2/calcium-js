import type { Action } from "./action";
import { Environment } from "../runtime/environment";
import { actionTable } from "../core/table";
import * as Keyword from "../core/keywords";

/**
 * terminate a program
 */
export class End implements Action {
  /**
   * do nothing
   * @param env
   */
  execute(env: Environment) {
    env.reachedEnd = true;
  }
}

actionTable.set(Keyword.Action.End, () => {
  return new End();
});
