const express = require("express");
const routes = require("./routes/route");
const app = express();

app.use(routes);

app.listen(5000, () => {
  console.log("Bookstore app is running on port 5000");
});
