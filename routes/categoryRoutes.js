import express from 'express';
import {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();


router.post("/new-category", authMiddleware, createCategory); // Créer une catégorie (protégé)
router.get("/categories", getCategories); // Récupérer toutes les catégories
router.get("/show-category/:categoryId", getCategory); // Récupérer une catégorie par ID
router.put("/update-category/:categoryId", authMiddleware, updateCategory); // Mettre à jour une catégorie (protégé)
router.delete("/delete-category/:categoryId", authMiddleware, deleteCategory); // Supprimer une catégorie (protégé)

export default router;











