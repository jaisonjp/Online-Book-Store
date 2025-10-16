import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    provider: { type: String, required: true, default: 'stripe' },
    amount: { type: Number, required: true },
    currency: { type: String, required: true, default: 'usd' },
    status: { type: String, required: true, default: 'succeeded' },
    raw: { type: Object }
  },
  { timestamps: true }
);

export const Payment = mongoose.model('Payment', paymentSchema);


