import express from "express";
import {
<<<<<<< HEAD
    getProducts,
    getProductById,
    createProduct,
    deleteProduct,
    updateProduct,
=======
  getProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct,
>>>>>>> 6f96a452b97946f9ba8da491af323dd03d3c8483
} from "../controllers/product.controller.js";

const router = express.Router();
// Obtener todos los productos
router.get("/products", getProducts);
// Obtener un producto específico por ID
router.get("/products/:id", getProductById);

// Crear un nuevo producto
router.post("/products", createProduct);

// Borrar un producto por ID
router.delete("/products/:id", deleteProduct);

// Actualizar un producto por ID
<<<<<<< HEAD
router.put("products/:id", updateProduct);
=======
router.put("/products/:idUpdate", updateProduct);

>>>>>>> 6f96a452b97946f9ba8da491af323dd03d3c8483
export default router;
