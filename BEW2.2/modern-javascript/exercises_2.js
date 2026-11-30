const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", ratings: 5 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", ratings: 4.5 },
  { title: "1984", author: "George Orwell", ratings: 4.7 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", ratings: 4 },
  { title: "Moby-Dick", author: "Herman Melville", ratings: 3.5 },
];

console.log(
  "q1:",
  books.filter((book) => book.ratings > 4),
);

const titles = books.map((book) => book.title);
console.log("q2:", titles);

console.log(
  "q3:",
  books.find((book) => book.title === "1984"),
);

console.log(
  "q4:",
  [...books].sort((a, b) => b.ratings - a.ratings),
);

console.log("q5:", [...books].sort((a, b) => b.ratings - a.ratings)[0].title);
