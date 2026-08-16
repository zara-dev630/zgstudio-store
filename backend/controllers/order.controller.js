const Order = require('../models/Order');
const Product = require('../models/Product');
const nodemailer = require('nodemailer');

// Helper to generate order number
const generateOrderNumber = () => {
  const chars = '0123456789';
  let result = 'ZG-';
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Send confirmation email
const sendOrderEmail = async (order, userEmail) => {
  try {
    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const itemsHtml = order.items.map(item => `
      <li>${item.name} x ${item.quantity} - Rs. ${item.price}</li>
    `).join('');

    let mailOptions = {
      from: `"ZGStudio" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `Order Confirmation - ${order.orderNumber}`,
      html: `
        <h1>Thank you for your order!</h1>
        <p>Order Number: <strong>${order.orderNumber}</strong></p>
        <p>Total Amount: Rs. ${order.finalAmount}</p>
        <h3>Items:</h3>
        <ul>${itemsHtml}</ul>
        <p>We will process your order soon.</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Order confirmation email sent to ${userEmail} (${order.orderNumber})`);
  } catch (error) {
    console.error('Email error:', error.message || error);
  }
};

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const placeOrder = async (req, res) => {
  try {
    const { 
      items, 
      totalAmount, 
      deliveryCharge, 
      discountAmount, 
      finalAmount, 
      shippingAddress 
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    const orderNumber = generateOrderNumber();

    const order = new Order({
      user: req.user._id,
      items,
      totalAmount,
      deliveryCharge,
      discountAmount,
      finalAmount,
      shippingAddress,
      orderNumber,
      paymentMethod: 'COD'
    });

    const createdOrder = await order.save();

    // Send email
    await sendOrderEmail(createdOrder, req.user.email);

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'name images')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (order) {
      // Check if user owns order or is admin
      if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized' });
      }
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Track order by number
// @route   GET /api/orders/track/:orderNumber
// @access  Public
const trackOrderByNumber = async (req, res) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber })
      .select('orderNumber status createdAt items finalAmount');

    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = req.body.status || order.status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  trackOrderByNumber,
  updateOrderStatus
};
