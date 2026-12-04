import type { Action } from "../action";
import { Address } from "./address";

export class CallingCmd {
  addr: Address;
  act: Action;
  constructor(addr: Address, cmd: Action) {
    this.addr = addr.clone();
    this.act = cmd;
  }
}
