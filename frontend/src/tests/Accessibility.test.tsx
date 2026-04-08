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

describe('Accessibility — labels on all inputs', () => {
  it('all personal info fields have accessible labels', () => {
    renderForm();

    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/apellido/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/teléfono/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/dirección/i)).toBeInTheDocument();
  });

  it('education fields have accessible labels when entries exist', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /añadir educación/i }),
    );

    expect(screen.getByLabelText(/institución/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/título/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/campo de estudio/i)).toBeInTheDocument();
  });

  it('work experience fields have accessible labels when entries exist', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /añadir experiencia/i }),
    );

    expect(screen.getByLabelText(/empresa/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cargo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/descripción/i)).toBeInTheDocument();
  });

  it('submit button has accessible text', () => {
    renderForm();

    expect(
      screen.getByRole('button', { name: /guardar candidato/i }),
    ).toBeInTheDocument();
  });
});

describe('Accessibility — ARIA attributes on error state', () => {
  it('personal info fields get aria-invalid and aria-describedby on error', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const firstNameInput = screen.getByLabelText(/nombre/i);
    expect(firstNameInput).toHaveAttribute('aria-invalid', 'true');
    expect(firstNameInput).toHaveAttribute(
      'aria-describedby',
      'firstName-error',
    );
    expect(
      document.getElementById('firstName-error'),
    ).toBeInTheDocument();

    const lastNameInput = screen.getByLabelText(/apellido/i);
    expect(lastNameInput).toHaveAttribute('aria-invalid', 'true');
    expect(lastNameInput).toHaveAttribute(
      'aria-describedby',
      'lastName-error',
    );

    const emailInput = screen.getByLabelText(/correo electrónico/i);
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(emailInput).toHaveAttribute('aria-describedby', 'email-error');
  });

  it('optional fields do not have aria-invalid when no error', async () => {
    renderForm();

    const phoneInput = screen.getByLabelText(/teléfono/i);
    expect(phoneInput).not.toHaveAttribute('aria-invalid');

    const addressTextarea = screen.getByLabelText(/dirección/i);
    expect(addressTextarea).not.toHaveAttribute('aria-invalid');
  });

  it('education fields get aria-invalid on error', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /añadir educación/i }),
    );

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const institutionInput = screen.getByLabelText(/institución/i);
    expect(institutionInput).toHaveAttribute('aria-invalid', 'true');
    expect(institutionInput).toHaveAttribute(
      'aria-describedby',
      'institution-0-error',
    );
  });

  it('work experience fields get aria-invalid on error', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /añadir experiencia/i }),
    );

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const companyInput = screen.getByLabelText(/empresa/i);
    expect(companyInput).toHaveAttribute('aria-invalid', 'true');
    expect(companyInput).toHaveAttribute(
      'aria-describedby',
      'company-0-error',
    );
  });

  it('aria-invalid is removed when field becomes valid', async () => {
    renderForm();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const firstNameInput = screen.getByLabelText(/nombre/i);
    expect(firstNameInput).toHaveAttribute('aria-invalid', 'true');

    await userEvent.type(firstNameInput, 'Juan');
    await userEvent.type(screen.getByLabelText(/apellido/i), 'Pérez');
    await userEvent.type(
      screen.getByLabelText(/correo electrónico/i),
      'juan@test.com',
    );

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    expect(firstNameInput).not.toHaveAttribute('aria-invalid');
    expect(firstNameInput).not.toHaveAttribute('aria-describedby');
  });
});
