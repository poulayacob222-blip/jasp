const Order = require('../models/Order');

// Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { customerName, customerPhone, customerAddress, customerEmail, items, totalPrice, paymentMethod } = req.body;
    
    const newOrder = await Order.create({
      customerName,
      customerPhone,
      customerAddress,
      customerEmail,
      items: JSON.stringify(items),
      totalPrice,
      paymentMethod
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order: newOrder
    });
  } catch (error) {
    console.error('Create Order Error:', error);
    res.status(500).json({ success: false, message: 'Server error while creating order' });
  }
};
// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error('Get Orders Error:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching orders' });
  }
};// Get count of orders for a specific user
exports.getUserOrderCount = async (req, res) => {
  try {
    const { email } = req.params;
    console.log('Fetching order count for email:', email);
    const count = await Order.count({
      where: { customerEmail: email }
    });
    console.log('Found count:', count);
    res.status(200).json({ success: true, count });
  } catch (error) {
    console.error('Get Order Count Error:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching order count' });
  }
};

// Get all orders for a specific user
exports.getUserOrders = async (req, res) => {
  try {
    const { email } = req.params;
    const orders = await Order.findAll({
      where: { customerEmail: email },
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error('Get User Orders Error:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching user orders' });
  }
};

// Get orders for currently logged in user
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { customerEmail: req.user.email },
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error('Get My Orders Error:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching your orders' });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    
    order.status = status;
    await order.save();
    
    res.status(200).json({ success: true, message: 'Status updated successfully', order });
  } catch (error) {
    console.error('Update Status Error:', error);
    res.status(500).json({ success: false, message: 'Server error while updating status' });
  }
};
