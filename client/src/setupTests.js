// client/src/setupTests.js
import '@testing-library/jest-dom';

// Create a global mock for the axios library.
// Every test in your suite will now use this fake version of axios
// instead of the real one. This effectively mocks your entire API layer.
jest.mock('axios', () => ({
  create: jest.fn(() => ({
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
    interceptors: {
      request: { use: jest.fn(), eject: jest.fn() },
      response: { use: jest.fn(), eject: jest.fn() },
    },
  })),
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
}));