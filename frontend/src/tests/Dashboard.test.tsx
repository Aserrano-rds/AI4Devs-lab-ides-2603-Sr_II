import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import Dashboard from '../pages/Dashboard';
import { AppRoutes } from '../App';

describe('Dashboard', () => {
  it('renders the "Añadir Candidato" button', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );

    const button = screen.getByRole('button', { name: /añadir candidato/i });
    expect(button).toBeInTheDocument();
  });

  it('renders the recruiter dashboard heading', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: /panel del reclutador/i }),
    ).toBeInTheDocument();
  });

  it('navigates to /candidates/add when button is clicked', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const button = screen.getByRole('button', { name: /añadir candidato/i });
    await userEvent.click(button);

    expect(
      screen.getByRole('heading', { name: /añadir candidato/i }),
    ).toBeInTheDocument();
  });
});
