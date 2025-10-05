import Product from "../models/Product.js";

// Créer un produit
export const createProduct = async (req, res) => {
  try {
    const { productName, productPrice, productCategory, productDescription, productImage } = req.body;
    const product = new Product({ productName, productPrice, productCategory, productDescription, productImage });
    await product.save();
    res.status(201).json({ message: "Produit créé", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer tous les produits
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un produit par ID
export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Produit non trouvé" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour un produit
export const updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Produit non trouvé" });
    res.json({ message: "Produit mis à jour", product: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un produit
export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Produit non trouvé" });
    res.json({ message: "Produit supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
