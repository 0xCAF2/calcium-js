const x = 7;

function calc(arr) {
  function addX(item) {
    return item + x;
  }
  return arr.map(addX);
}

const arr = calc([1, 2, x]);
const arr2 = [8, 9, 14];

const result = arr.toString() === arr2.toString();
console.log(result);
