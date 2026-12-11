const x = 7;

const arr = [1, 2, x];

const arr2 = [x, arr];

function addToElem(elem) {
  if (Array.isArray(elem)) {
    return elem;
  }
  return elem + 1;
}

const result = arr2.map(addToElem);
console.log(result); // [8, [1, 2, 7]]
