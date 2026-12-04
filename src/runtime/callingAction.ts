import type { Action } from "../action";
import { Address } from "./address";

export class CallingAction {
  addr: Address;
  act: Action;
  constructor(addr: Address, act: Action) {
    this.addr = addr.clone();
    this.act = act;
  }
}
