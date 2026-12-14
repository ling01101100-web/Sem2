let products = [
  { id: 101, name: "Wireless Mouse", price: 79.9, stock: 25 },

  { id: 102, name: "Mechanical Keyboard", price: 199.0, stock: 10 },

  { id: 103, name: "USB-C Hub", price: 59.5, stock: 0 },
];

exports.getAllProducts = (req, res) => {
  res.json(products);
};
exports.getProductById = (req, res) => {
  const productId = req.params.id;
  const product = products.find((p) => p.id === Number(productId));
  res.json(product);
};
exports.addNewProduct = (req, res) => {
  const newProduct = req.body;
  products.push(newProduct);
  res.json(newProduct);
};
exports.updateProduct = (req, res) => {
  const productId = req.params.id;
  const product = products.find((p) => p.id === Number(productId));
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  const { name, price, stock } = req.body;
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (stock !== undefined) product.stock = stock;
  res.json(product);
};
exports.deleteProduct = (req, res) => {
  const productId = req.params.id;
  const index = products.findIndex((p) => p.id == Number(productId));
  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }
  const deletedProduct = products.splice(index, 1);
  res.json({
    message: "Product Deleted",
    deletedProduct: deletedProduct,
    newProduct: products,
  });
};
