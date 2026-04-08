import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import CandidateForm from '../components/candidates/CandidateForm';

function renderForm() {
  return render(
    <BrowserRouter>
      <CandidateForm />
    </BrowserRouter>,
  );
}

describe('PersonalInfoSection', () => {
  it('renders all five fields with their labels', () => {
    renderForm();

    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/apellido/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/teléfono/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/dirección/i)).toBeInTheDocument();
  });

  it('shows error when firstName is empty on submit', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i })
    );

    expect(
      screen.getByText(/el nombre es obligatorio/i)
    ).toBeInTheDocument();
  });

  it('shows error when lastName is empty on submit', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i })
    );

    expect(
      screen.getByText(/el apellido es obligatorio/i)
    ).toBeInTheDocument();
  });

  it('shows error when email is empty on submit', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i })
    );

    expect(
      screen.getByText(/el correo electrónico es obligatorio/i)
    ).toBeInTheDocument();
  });

  it('shows error when email format is invalid', async () => {
    renderForm();

    await userEvent.type(screen.getByLabelText(/nombre/i), 'Juan');
    await userEvent.type(screen.getByLabelText(/apellido/i), 'Pérez');
    await userEvent.type(
      screen.getByLabelText(/correo electrónico/i),
      'not-an-email'
    );

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i })
    );

    expect(
      screen.getByText(/el formato del correo electrónico no es válido/i)
    ).toBeInTheDocument();
  });

  it('does not show errors for optional fields when empty', async () => {
    renderForm();

    await userEvent.type(screen.getByLabelText(/nombre/i), 'Juan');
    await userEvent.type(screen.getByLabelText(/apellido/i), 'Pérez');
    await userEvent.type(
      screen.getByLabelText(/correo electrónico/i),
      'juan@test.com'
    );

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i })
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('accepts valid data without showing any errors', async () => {
    renderForm();

    await userEvent.type(screen.getByLabelText(/nombre/i), 'Juan');
    await userEvent.type(screen.getByLabelText(/apellido/i), 'Pérez');
    await userEvent.type(
      screen.getByLabelText(/correo electrónico/i),
      'juan@test.com'
    );
    await userEvent.type(screen.getByLabelText(/teléfono/i), '+34 612 345 678');
    await userEvent.type(screen.getByLabelText(/dirección/i), 'Calle Mayor 1');

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i })
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
