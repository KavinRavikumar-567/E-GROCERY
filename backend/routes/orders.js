import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// Get all orders
router.get('/', async (req, res) => {
  try {
    const orders = await db.getOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
});

// Create a new order
router.post('/', async (req, res) => {
  try {
    const { user, items, totalAmount, shippingAddress, paymentMethod } = req.body;

    if (!user || !items || !items.length || !totalAmount || !shippingAddress || !paymentMethod) {
      return res.status(400).json({ message: "Missing required order details" });
    }

    // Check and deduct product stocks
    for (const item of items) {
      // Find product by name or match it in db
      const products = await db.getProducts();
      // Try to find by checking name
      const dbProduct = products.find(p => p.name === item.productName);

      if (dbProduct) {
        if (dbProduct.stock < item.quantity) {
          return res.status(400).json({ 
            message: `Insufficient stock for ${dbProduct.name}. Only ${dbProduct.stock} left.` 
          });
        }
        // Update product stock
        await db.updateProduct(dbProduct._id, { stock: dbProduct.stock - item.quantity });
      }
    }

    const newOrder = await db.createOrder({
      user,
      items,
      totalAmount: Number(totalAmount),
      shippingAddress,
      paymentMethod
    });

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: "Error placing order", error: error.message });
  }
});

// Update order status (Admin operation)
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const updated = await db.updateOrderStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating order status", error: error.message });
  }
});

export default router;
