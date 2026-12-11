import type { Action } from "./action";
import { actionTable } from "../core/table";
import { Environment } from "../runtime/environment";
import * as Index from "../core/indexes";
import * as Keyword from "../core/keywords";

export class Comment implements Action {
  constructor(public readonly text: string | undefined) {}

  execute(env: Environment): void {
    // do nothing
  }
}

actionTable.set(Keyword.Action.Comment, (stmt) => {
  return new Comment(stmt[Index.Comment.Text] as string | undefined);
});
