let n = 42;

function isGreaterThan(num, threshold) {
  if (num > threshold) {
    console.log(num + " is greater than " + threshold);
  } else {
    console.log(num + " is not greater than " + threshold);
  }
}

function isEven(num) {
  if (num % 2 === 0) {
    console.log(num + " is even");
  } else {
    console.log(num + " is odd");
  }
}

isGreaterThan(n, 50);
isEven(n);

n = 777;
isGreaterThan(n, 100);
isEven(n);
