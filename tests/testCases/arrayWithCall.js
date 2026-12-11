let obj = {};
obj.counter = 0;

function increment(x) {
  obj.counter++;
  return x + 1;
}

const arr = [1, 2, increment(2)];

const y = increment(arr[2]);
arr.push(y);

function sum(arr) {
  function innerSum(acc, val) {
    return acc + val;
  }
  return arr.reduce(innerSum, 0);
}

const z = sum([increment(y), increment(y + increment(0))]);
arr.push(z);

arr.push(obj.counter);
console.log(arr);
