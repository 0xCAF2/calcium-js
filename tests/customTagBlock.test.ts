import { Block, Kind, Result, Status, Action, Address, Environment, Runtime, Index } from "../src";

import { expect, test } from "vite-plus/test";

class CustomTagBlock extends Block {
  public readonly kind = Kind.Custom;

  constructor(
    public readonly tag: string,
    address: Address,
    enter: (env: Environment) => boolean,
    exit: (env: Environment) => Result,
  ) {
    super(Kind.Custom, address, enter, exit);
  }
}

class CustomTagAction implements Action {
  constructor(public readonly tag: string) {}

  execute(env: Environment): void {
    const customBlock = new CustomTagBlock(
      this.tag,
      env.address,
      () => {
        const indent = "  ".repeat(customBlock.address.indent);
        console.log(`${indent}<${this.tag}>`);
        return true;
      },
      () => {
        const indent = "  ".repeat(customBlock.address.indent);
        console.log(`${indent}</${this.tag}>`);
        env.address.shift(-1);
        return Result.Shifted;
      },
    );
    customBlock.willEnter(env);
  }
}

test("custom tag blocks", () => {
  const runtime = new Runtime([
    [1, [], "tag", "html"],
    [2, [], "tag", "body"],
    [3, [], "tag", "div"],
    [4, [], "tag", "p"],
    [5, [], "//"],
    [3, [], "tag", "footer"],
    [4, [], "//"],
    [1, [], "end"],
  ]);

  runtime.defineAction("tag", (stmt) => {
    const tagName = stmt[Index.Statement.FirstArg];
    return new CustomTagAction(tagName);
  });

  expect(runtime.run()).toBe(Status.Terminated);
});
