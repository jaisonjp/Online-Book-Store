import asyncHandler from 'express-async-handler';
import { Order } from '../models/Order.js';

export const addOrderItems = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body;
  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }
  // Normalize order items to ensure server accepts minimal client payload
  const normalizedItems = orderItems.map((i) => ({
    name: i.name,
    qty: Number(i.qty) || 1,
    image: i.image || '',
    price: Number(i.price) || 0,
    book: i.book
  }));
  const order = new Order({
    user: req.user._id,
    orderItems: normalizedItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice
  });
  const created = await order.save();
  res.status(201).json(created);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
  res.json(orders);
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name email').sort('-createdAt');
  res.json(orders);
});

export const markOrderPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  order.isPaid = true;
  order.paidAt = new Date();
  order.status = 'Paid';
  order.paymentResult = {
    id: req.body.id,
    status: req.body.status,
    update_time: req.body.update_time,
    email_address: req.body.email_address
  };
  const updated = await order.save();
  res.json(updated);
});

// Admin approves order after verifying payment (moves to Shipped)
export const approveOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (!order.isPaid) {
    res.status(400);
    throw new Error('Cannot approve unpaid order');
  }
  order.status = 'Shipped';
  const updated = await order.save();
  res.json(updated);
});


