const express = require("express");
const controller = require("../controllers/controller");

const router = express.Router();

router.get("/books", controller.listBooks);
router.get("/books/:id", controller.getBook);

router.get("/reviews", controller.listReviews);
router.get("/reviews/:id", controller.getReview);

router.get("/authors", controller.listAuthors);
router.get("/authors/:id", controller.getAuthor);

module.exports = router;
