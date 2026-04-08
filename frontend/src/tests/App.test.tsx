import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

test('renders the dashboard', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /panel del reclutador/i }),
  ).toBeInTheDocument();
});
