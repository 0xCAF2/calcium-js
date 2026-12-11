const x = 7;

function calc(arr) {
  function addX(item) {
    return item + x;
  }
  return arr.map(addX);
}

const result = calc([1, 2, x]) == [8, 9, 14];
console.log(result);
