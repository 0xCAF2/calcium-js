const date = new Date(2026, 11, 11);
const year = date.getFullYear();
const month = date.getMonth() + 1;
const day = date.getDate();

const result = year.toString() + "-" + month.toString() + "-" + day.toString();
console.log(result); // 2026-12-11
