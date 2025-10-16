import api from "./api";

// No-op for mock flow; keep endpoint for compatibility but not required
export const createPaymentIntent = (data) => Promise.resolve({ clientSecret: `mock_${Date.now()}`, ...data });
