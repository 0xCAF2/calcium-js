import { Address } from "./address";
import { Block, Result } from "./block";
import { CallingAction } from "./callingAction";
import * as Idx from "../core/indexes";
import { Namespace } from "./namespace";
import type { Statement } from "./statement";
import * as Expr from "../expression";
import type { AnyType } from "./types";
import type { StatementParser } from "./parser";
import type { RuntimeOptions } from "./runtime";

export type OutputFunction = (desc: string) => void;

export class Environment {
  address = new Address(1, 0, "main");
  blocks: Block[] = [];
  calls: CallingAction[] = [];
  code = new Map<string, Statement[]>();
  context: Namespace;
  customData = new Map<string, any>();

  /**
   * consumes a statement and returns an action.
   */
  parser: StatementParser;

  reachedEnd = false;
  returnedValue: AnyType;
  stack: Namespace[] = [];
  thisObj: AnyType;

  constructor(parser: StatementParser, options: RuntimeOptions, code: Statement[] = []) {
    this.code.set("main", code);
    // initialize the global context with options
    this.context = new Namespace(undefined, options);
    this.parser = parser;
  }

  evaluate(value: Expr.Expression): AnyType {
    if (
      value instanceof Expr.Variable ||
      value instanceof Expr.Property ||
      value instanceof Expr.Subscript ||
      value instanceof Expr.Call ||
      value instanceof Expr.New ||
      value instanceof Expr.BinaryOperator ||
      value instanceof Expr.UnaryOperator
    ) {
      return value.evaluate(this);
    } else if (Array.isArray(value)) {
      return value.map((v) => (value === v ? v : this.evaluate(v)));
    } else {
      // Object or primitive value, return as is
      return value;
    }
  }

  skipToNextLine() {
    let nextIndex: number;
    outer: while (true) {
      nextIndex = this.address.line + 1;
      if (nextIndex >= this.currentModule.length) {
        return;
      }
      inner: while (true) {
        const nextStmt = this.currentModule[nextIndex];
        const nextIndent = nextStmt[Idx.Statement.Indent];
        const delta = this.address.indent - nextIndent;
        if (delta > 0) {
          // some blocks must be popped.
          for (let i = 0; i < delta; ++i) {
            const result = this.blocks.at(-1)!.didExit(this);
            if (result === Result.Jumpped) {
              continue outer;
            }
          }
          break outer;
        } else if (delta === 0) {
          break outer;
        } else {
          nextIndex += 1;
          continue inner;
        }
      }
    }
    this.address.line = nextIndex;
  }

  get currentModule(): Statement[] {
    return this.code.get(this.address.module)!;
  }
}
