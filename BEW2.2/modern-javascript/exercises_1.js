const numbers = [1, 2, 3, 4, 5];

//
// q1
//
console.log(
  "q1:",
  numbers.map((num) => num * num),
);

//
// q2
//
console.log(
  "q2:",
  numbers.filter((num) => num > 2),
);

//
// q3
//
console.log("q3:");
numbers.forEach((value, index) => console.log(`    ${index}: ${value}`));

numbers.push(6);

//
// q4
//
console.log(
  "q4:",
  numbers.find((num) => num / 3 === 1),
);

numbers.pop();

//
// q5
//
console.log(
  "q5:",
  numbers.filter((num) => num > 2).map((num) => num * num),
);
