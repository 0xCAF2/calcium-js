import { Runtime } from "../../src";
import { convertJsToCalcium } from "./fileReader";

export function runTest(fileName: string, runner: (r: Runtime) => void): void {
  const code = convertJsToCalcium(fileName);
  console.debug(code);
  const runtime = new Runtime(code, {
    canAccessWindow: false,
    enableGlobal: true,
  });
  runner(runtime);
}
