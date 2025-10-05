
// routes/productRoutes.js
import express from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.post("/new-product", createProduct);
router.get("/products", getProducts);
router.get("/show-product/:productId", getProduct);
router.put("/update-product/:productId", updateProduct);
router.delete("/delete-product/:productId", deleteProduct);

export default router;


