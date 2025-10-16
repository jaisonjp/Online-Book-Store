import api from "./api";

export const createReview = (bookId, data) => api.post(`/books/${bookId}/reviews`, data).then(r => r.data);
