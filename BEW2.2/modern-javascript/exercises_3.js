const student = {
  id: "101",
  name: "John Doe",
  courses: ["Math", "English", "Science"],
  parents: {
    father: "Mr. Doe",
    mother: "Mrs. Doe",
  },
};

// ===== q1 =====
console.log("q1:");
const {
  id,
  name,
  courses,
  parents: { father, mother },
} = student;
console.log(id); // 101
console.log(name); // John Doe
console.log(father); // Mr. Doe
// ==== q1 =====

// ===== q2 =====
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [...arr1, ...arr2];
const arr4 = [...arr1];
// ===== q2 =====

// ===== q3 =====
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const [first, second, third, fourth, fifth, ...rest] = numbers;
const firstHalf = [first, second, third, fourth, fifth];
const secondHalf = [...rest];
// ===== q3 =====

// ===== q4 =====
const numbersForQ4 = [1, 2, 3];

function sum([a, b, c]) {
  return a + b + c;
}
console.log(sum(numbersForQ4));
// ===== q4 =====
