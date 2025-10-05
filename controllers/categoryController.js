


import Category from "../models/Category.js";

// Créer une catégorie
export const createCategory = async (req, res) => {
  try {
    const { categoryName, categoryDescription } = req.body;
    if (categoryName == null || categoryName == undefined || categoryName == '') {
      return res.status(400).json({
        success: false,
        message: "categoryName est requis",
      });
    }
    const category = new Category({
      categoryName : categoryName,          // Champ exact du schema
      categoryDescription : "",   // Optionnel
    });

    await category.save();

    res.status(201).json({ success: true, category });
  } catch (error) {
    console.log(error);
    // Gestion d'erreurs plus précise pour doublons
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "Cette catégorie existe déjà" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// Récupérer toutes les catégories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find(); // Utiliser Category et non Categories
    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Récupérer une catégorie par ID
export const getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: "Category non trouvée" });
    res.status(200).json({ success: true, category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Mettre à jour une catégorie
export const updateCategory = async (req, res) => {
  try {
    const { categoryName, categoryDescription } = req.body;

    const updated = await Category.findByIdAndUpdate(
      req.params.id,
      { categoryName, categoryDescription },
      { new: true, runValidators: true } // Assure la validation
    );

    if (!updated) return res.status(404).json({ success: false, message: "Category non trouvée" });

    res.status(200).json({ success: true, message: "Category mise à jour", category: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Supprimer une catégorie
export const deleteCategory = async (req, res) => {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Category non trouvée" });
    res.status(200).json({ success: true, message: "Category supprimée" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};




