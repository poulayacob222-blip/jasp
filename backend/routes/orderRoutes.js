const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Submit an order (Requires login)
router.post('/orders', protect, orderController.createOrder);

// Get all orders (Admin only)
router.get('/orders', protect, adminOnly, orderController.getAllOrders);

// Get user order count (Requires login)
router.get('/orders/count/:email', protect, orderController.getUserOrderCount);

// Get all orders for a user (Requires login)
router.get('/orders/user/:email', protect, orderController.getUserOrders);

// Get orders for current user (Requires login)
router.get('/orders/my-orders', protect, orderController.getMyOrders);

// Update order status (Admin only)
router.patch('/orders/:id/status', protect, adminOnly, orderController.updateOrderStatus);

module.exports = router;
