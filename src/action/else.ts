import { actionTable } from "../core/table";
import { Environment } from "../runtime/environment";
import { Conditional } from "./conditional";
import * as Keyword from "../core/keywords";

export class Else extends Conditional {
  isSatisfied(env: Environment): boolean {
    // When an else action becomes the current line,
    // the runtime should always enter this else block.
    return true;
  }
}

actionTable.set(Keyword.Action.Else, () => {
  return new Else();
});
