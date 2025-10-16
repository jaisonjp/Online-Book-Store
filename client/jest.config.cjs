// client/jest.config.cjs
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  
  // THIS IS THE GUARANTEED FIX:
  moduleNameMapper: {
    // This rule is a regular expression that says:
    // "If you see ANY import path that ends with '/api/api.js',
    // IGNORE it and use the file at '<rootDir>/src/__mocks__/api.js' instead."
    // This happens BEFORE Jest reads the file, preventing the syntax error.
    '.*\/api\/api.js$': '<rootDir>/src/__mocks__/api.js',

    // This is your standard alias for other imports like @/components.
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  
  // This correctly transforms your React JSX code.
  transform: {
    '^.+\\.(js|jsx)$': '@swc/jest',
  },
};