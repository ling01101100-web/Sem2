const express = require("express");
const app = express();

const product_routes = require("./routes/product_routes");

app.use("/products", product_routes);

const POST = 3000;
app.listen(POST, () => {
  console.log(`Products API is hosted at http://localhost:${PORT}`);
});
