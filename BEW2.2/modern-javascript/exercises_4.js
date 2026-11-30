const book = {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  characters: ["Bilbo", "Gandalf", "Thorin", "Smaug"],
  publication: {
    year: 1937,
    publisher: "George Allen & Unwin",
  },
};

// ===== q1 =====
const {
  title,
  author,
  characters,
  publication: { year, publisher },
} = book;
// ===== q1 =====

// ===== q2 =====
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const obj3 = { ...obj1, ...obj2 };
const obj4 = { ...obj1 };
// ===== q2 =====

// ===== q3 =====
const data = {
  numbers1: [1, 2, 3, 4],
  numbers2: [5, 6, 7, 8],
};
const { numbers1: array1, numbers2: array2 } = data;
const array3 = [...array1, ...array2];
console.log(array1); // [1, 2, 3, 4]
console.log(array2); // [5, 6, 7, 8]
console.log(array3); // [1, 2, 3, 4, 5, 6, 7, 8]
// ===== q3 =====
