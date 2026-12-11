import type { Environment } from "../runtime/environment";

export interface Action {
  execute(env: Environment): void;
}
