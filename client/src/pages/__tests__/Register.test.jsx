// client/src/pages/__tests__/Register.test.jsx

// Mock the react-router-dom module to control navigation
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

// Mock the AuthContext module to control the useAuth hook
jest.mock('../../context/AuthContext.jsx');

import { describe, test, expect, beforeEach, jest } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Register from '../Register.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

describe('Register Component', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  test('A passing test: successful submission calls register and navigates', async () => {
    // Arrange
    const user = userEvent.setup();
    const mockRegister = jest.fn();
    useAuth.mockReturnValue({
      register: mockRegister,
      error: null,
    });

    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>
    );

    // Act
    await user.type(screen.getByLabelText(/name/i), 'John Doe');
    await user.type(screen.getByLabelText(/email/i), 'john.doe@example.com');
    await user.type(screen.getByLabelText(/password/i), 'SecurePass123');
    await user.click(screen.getByRole('button', { name: /create account/i }));

    // Assert
    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john.doe@example.com',
        password: 'SecurePass123',
      });
    });
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });
});