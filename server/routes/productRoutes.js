
const express = require("express");
const router = express.Router();

const {
  getProducts,
  createProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect, adminOnly } = require("../middleware/auth");

// Public: view products
router.get("/", getProducts);

// Admin only: add product
router.post("/", protect, adminOnly, createProduct);

// Admin only: delete product
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
