import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CandidateForm from '../components/candidates/CandidateForm';

function renderForm() {
  return render(
    <BrowserRouter>
      <CandidateForm />
    </BrowserRouter>,
  );
}

function fillPersonalInfo() {
  fireEvent.change(screen.getByLabelText(/nombre/i), {
    target: { value: 'Juan' },
  });
  fireEvent.change(screen.getByLabelText(/apellido/i), {
    target: { value: 'Pérez' },
  });
  fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
    target: { value: 'juan@test.com' },
  });
}

describe('WorkExperienceSection', () => {
  beforeEach(() => {
    renderForm();
  });

  it('renders the "Añadir Experiencia" button on initial load', () => {
    expect(
      screen.getByRole('button', { name: /añadir experiencia/i }),
    ).toBeInTheDocument();
  });

  it('adds a work experience block with all fields when clicking "Añadir Experiencia"', () => {
    fireEvent.click(
      screen.getByRole('button', { name: /añadir experiencia/i }),
    );

    expect(screen.getByLabelText(/empresa/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cargo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/descripción/i)).toBeInTheDocument();
    // Use getAllByLabelText for date fields since EducationSection could also have them
    const startDateInputs = screen.getAllByLabelText(/fecha de inicio/i);
    const endDateInputs = screen.getAllByLabelText(/fecha de fin/i);
    expect(startDateInputs.length).toBeGreaterThanOrEqual(1);
    expect(endDateInputs.length).toBeGreaterThanOrEqual(1);
  });

  it('removes the work experience block when clicking "Eliminar"', () => {
    fireEvent.click(
      screen.getByRole('button', { name: /añadir experiencia/i }),
    );

    expect(screen.getByLabelText(/empresa/i)).toBeInTheDocument();

    const removeButtons = screen.getAllByRole('button', {
      name: /eliminar/i,
    });
    // Click the last Eliminar button (the one belonging to work experience)
    fireEvent.click(removeButtons[removeButtons.length - 1]);

    expect(screen.queryByLabelText(/empresa/i)).not.toBeInTheDocument();
  });

  it('shows validation errors for required fields when submitting with empty work experience entry', () => {
    fireEvent.click(
      screen.getByRole('button', { name: /añadir experiencia/i }),
    );

    fillPersonalInfo();
    fireEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const alerts = screen.getAllByRole('alert');
    const alertTexts = alerts.map((a) => a.textContent);
    expect(alertTexts).toContain('La empresa es obligatoria');
    expect(alertTexts).toContain('El cargo es obligatorio');
    expect(alertTexts).toContain('La fecha de inicio es obligatoria');
  });

  it('does not show errors for optional fields (description, endDate) when empty', () => {
    fireEvent.click(
      screen.getByRole('button', { name: /añadir experiencia/i }),
    );

    fireEvent.change(screen.getByLabelText(/empresa/i), {
      target: { value: 'Acme Corp' },
    });
    fireEvent.change(screen.getByLabelText(/cargo/i), {
      target: { value: 'Developer' },
    });
    // Fill the work experience startDate (last one in the DOM)
    const startDateInputs = screen.getAllByLabelText(/fecha de inicio/i);
    fireEvent.change(startDateInputs[startDateInputs.length - 1], {
      target: { value: '2023-01-15' },
    });

    fillPersonalInfo();
    fireEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const alerts = screen.queryAllByRole('alert');
    expect(alerts).toHaveLength(0);
  });
});
