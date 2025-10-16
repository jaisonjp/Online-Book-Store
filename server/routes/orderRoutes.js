import express from 'express';
import { addOrderItems, getMyOrders, getOrders, markOrderPaid, approveOrder } from '../controllers/orderController.js';
import { admin, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, addOrderItems).get(protect, admin, getOrders);
router.get('/myorders', protect, getMyOrders);
router.put('/:id/pay', protect, markOrderPaid);
router.put('/:id/approve', protect, admin, approveOrder);

export default router;


