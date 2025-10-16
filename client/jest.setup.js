// client/jest.setup.js

Object.defineProperty(global, 'import.meta', {
    value: {
      env: {
        VITE_API_URL: 'http://localhost:5000/api',
        // Add any other env variables your app uses here
      },
    },
    writable: true,
  });