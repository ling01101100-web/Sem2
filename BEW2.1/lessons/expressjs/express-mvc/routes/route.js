const express = require("express"); // Import the express package
const routes = express.Router(); // Create an express router variable
const controller = require("../controllers/controller");

routes.get("/", controller.homePage);
routes.get("/", controller.aboutPage);

module.exports = routes;
