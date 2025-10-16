import asyncHandler from 'express-async-handler';

// Mock Stripe intent creator
export const createPaymentIntent = asyncHandler(async (req, res) => {
  const { amount, currency = 'usd' } = req.body;
  if (!amount || amount <= 0) {
    res.status(400);
    throw new Error('Invalid amount');
  }
  // Return a fake clientSecret to simulate Stripe
  const clientSecret = `mock_secret_${Date.now()}`;
  res.json({ clientSecret, amount, currency });
});


