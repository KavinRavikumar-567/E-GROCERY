import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// Get all products (with optional search and category filters)
router.get('/', async (req, res) => {
  try {
    let products = await db.getProducts();
    const { category, q } = req.query;

    if (category && category !== 'All') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (q) {
      const searchTerm = q.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        (p.description && p.description.toLowerCase().includes(searchTerm))
      );
    }

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error: error.message });
  }
});

// Get a single product
router.get('/:id', async (req, res) => {
  try {
    const product = await db.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product", error: error.message });
  }
});

// Create a product (Admin operation)
router.post('/', async (req, res) => {
  try {
    const { name, category, price, unit, stock, image, description, popular } = req.body;
    if (!name || !category || !price || !unit || stock === undefined || !image) {
      return res.status(400).json({ message: "Please enter all required fields" });
    }

    const newProduct = await db.createProduct({
      name,
      category,
      price: Number(price),
      unit,
      stock: Number(stock),
      image,
      description,
      popular: popular || false
    });

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Error creating product", error: error.message });
  }
});

// Update a product (Admin operation)
router.put('/:id', async (req, res) => {
  try {
    const { name, category, price, unit, stock, image, description, popular } = req.body;
    const existing = await db.getProductById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Product not found" });
    }

    const updated = await db.updateProduct(req.params.id, {
      name: name || existing.name,
      category: category || existing.category,
      price: price !== undefined ? Number(price) : existing.price,
      unit: unit || existing.unit,
      stock: stock !== undefined ? Number(stock) : existing.stock,
      image: image || existing.image,
      description: description !== undefined ? description : existing.description,
      popular: popular !== undefined ? popular : existing.popular
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating product", error: error.message });
  }
});

// Delete a product (Admin operation)
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await db.deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted successfully", deleted });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error: error.message });
  }
});

export default router;
