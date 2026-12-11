function isGreaterThan(num, threshold) {
  if (num > threshold) {
    console.log(num + " is greater than " + threshold);
    return true;
  } else {
    console.log(num + " is not greater than " + threshold);
    return false;
  }
}

function isEven(num) {
  if (num % 2 === 0) {
    console.log(num + " is even");
    return true;
  } else {
    console.log(num + " is odd");
    return false;
  }
}

const results = [];

let n = 42;
results[0] = isGreaterThan(n, 50);
results[1] = isEven(n);

n = 777;
results[2] = isGreaterThan(n, 100);
results[3] = isEven(n);
n = 50;
results[4] = isGreaterThan(n, 50);
results[5] = isEven(n);

const result = results == [false, true, true, false, false, true];
console.log(result);
