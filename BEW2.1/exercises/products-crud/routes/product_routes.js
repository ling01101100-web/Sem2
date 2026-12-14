const express = require("express");
const product_controller = require("../controllers/product_controller");

const router = express.Router();

router.use(express.json());

router.get("/", product_controller.getAllProducts);
router.get("/:id", product_controller.getProductById);
router.get("/", product_controller.addNewProduct);
router.get("/:id", product_controller.udateProduct);
router.get("/:id", product_controller.deleteProduct);

module.exports = router;
