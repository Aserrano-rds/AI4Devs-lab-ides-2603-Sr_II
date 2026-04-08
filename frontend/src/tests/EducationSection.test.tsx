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

describe('EducationSection', () => {
  beforeEach(() => {
    renderForm();
  });

  it('renders the "Añadir Educación" button on initial load', () => {
    expect(
      screen.getByRole('button', { name: /añadir educación/i }),
    ).toBeInTheDocument();
  });

  it('adds an education block with all five fields when clicking "Añadir Educación"', () => {
    fireEvent.click(
      screen.getByRole('button', { name: /añadir educación/i }),
    );

    expect(screen.getByLabelText(/institución/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/título/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/campo de estudio/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/fecha de inicio/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/fecha de fin/i)).toBeInTheDocument();
  });

  it('removes the correct education block when clicking "Eliminar"', () => {
    const addButton = screen.getByRole('button', {
      name: /añadir educación/i,
    });

    fireEvent.click(addButton);
    fireEvent.click(addButton);

    const institutionInputs = screen.getAllByLabelText(/institución/i);
    fireEvent.change(institutionInputs[0], { target: { value: 'MIT' } });
    fireEvent.change(institutionInputs[1], { target: { value: 'Stanford' } });

    const removeButtons = screen.getAllByRole('button', {
      name: /eliminar/i,
    });
    fireEvent.click(removeButtons[0]);

    const remainingInputs = screen.getAllByLabelText(/institución/i);
    expect(remainingInputs).toHaveLength(1);
    expect(remainingInputs[0]).toHaveValue('Stanford');
  });

  it('shows validation errors for required fields when submitting with empty education entry', () => {
    fireEvent.click(
      screen.getByRole('button', { name: /añadir educación/i }),
    );

    fillPersonalInfo();
    fireEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const alerts = screen.getAllByRole('alert');
    const alertTexts = alerts.map((a) => a.textContent);
    expect(alertTexts).toContain('La institución es obligatoria');
    expect(alertTexts).toContain('El título es obligatorio');
    expect(alertTexts).toContain('La fecha de inicio es obligatoria');
  });

  it('does not show errors for optional fields when they are empty', () => {
    fireEvent.click(
      screen.getByRole('button', { name: /añadir educación/i }),
    );

    fireEvent.change(screen.getByLabelText(/institución/i), {
      target: { value: 'MIT' },
    });
    fireEvent.change(screen.getByLabelText(/título/i), {
      target: { value: 'BS' },
    });
    fireEvent.change(screen.getByLabelText(/fecha de inicio/i), {
      target: { value: '2020-01-01' },
    });

    fillPersonalInfo();
    fireEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const alerts = screen.queryAllByRole('alert');
    expect(alerts).toHaveLength(0);
  });

  it('passes validation when no education entries exist', () => {
    fillPersonalInfo();
    fireEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    const alerts = screen.queryAllByRole('alert');
    expect(alerts).toHaveLength(0);
  });
});
