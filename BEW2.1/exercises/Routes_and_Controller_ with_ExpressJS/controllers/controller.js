// In-memory data store for the bookstore.
const books = [
  {
    id: "b1",
    title: "Book One",
    description: "Description of book one",
    authorId: "a1",
  },
  {
    id: "b2",
    title: "Book Two",
    description: "Description of book two",
    authorId: "a2",
  },
];

const reviews = [
  { id: "r1", text: "Amazing book!", bookId: "b1" },
  { id: "r2", text: "Decent read.", bookId: "b2" },
];

const authors = [
  { id: "a1", name: "Author One", bio: "Bio of Author One" },
  { id: "a2", name: "Author Two", bio: "Bio of Author Two" },
];

const createListHandler = (resourceName, records) => (req, res) => {
  res.json({ [resourceName]: records });
};

const createDetailHandler = (resourceName, records) => (req, res) => {
  const record = records.find((item) => item.id === req.params.id);

  if (!record) {
    return res.status(404).json({ error: `${resourceName} not found` });
  }

  return res.json({ [resourceName.slice(0, -1)]: record });
};

exports.listBooks = createListHandler("books", books);
exports.getBook = createDetailHandler("books", books);
exports.listReviews = createListHandler("reviews", reviews);
exports.getReview = createDetailHandler("reviews", reviews);
exports.listAuthors = createListHandler("authors", authors);
exports.getAuthor = createDetailHandler("authors", authors);
