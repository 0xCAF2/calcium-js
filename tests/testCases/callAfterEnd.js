function fib(n) {
  if (n <= 2) {
    return 1;
  }
  return fib(n - 1) + fib(n - 2);
}

const result = {};
function eventHandler() {
  const n = moduleA.add(-32);
  result.answer = fib(n);
}

console.log(fib(10));
