import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import CandidateForm from '../components/candidates/CandidateForm';
import { createCandidate, uploadCv } from '../services/candidateService';
import { ApiError, Candidate } from '../types/candidate';

jest.mock('../services/candidateService');

const mockedCreateCandidate = createCandidate as jest.MockedFunction<
  typeof createCandidate
>;
const mockedUploadCv = uploadCv as jest.MockedFunction<typeof uploadCv>;

const mockCandidate: Candidate = {
  id: 1,
  firstName: 'Juan',
  lastName: 'Pérez',
  email: 'juan@test.com',
  phone: '',
  address: '',
  cvFilePath: null,
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
  education: [],
  workExperience: [],
};

function renderForm() {
  return render(
    <BrowserRouter>
      <CandidateForm />
    </BrowserRouter>,
  );
}

async function fillRequiredFields() {
  await userEvent.type(screen.getByLabelText(/nombre/i), 'Juan');
  await userEvent.type(screen.getByLabelText(/apellido/i), 'Pérez');
  await userEvent.type(
    screen.getByLabelText(/correo electrónico/i),
    'juan@test.com',
  );
}

describe('CandidateForm Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows success notification after successful submission', async () => {
    mockedCreateCandidate.mockResolvedValue(mockCandidate);

    renderForm();
    await fillRequiredFields();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    await waitFor(() => {
      expect(
        screen.getByText(/candidato añadido exitosamente al sistema/i),
      ).toBeInTheDocument();
    });

    expect(mockedCreateCandidate).toHaveBeenCalledWith(
      expect.objectContaining({
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@test.com',
      }),
    );
  });

  it('calls both createCandidate and uploadCv when a CV file is provided', async () => {
    const candidateWithCv = { ...mockCandidate, cvFilePath: 'uploads/cv.pdf' };
    mockedCreateCandidate.mockResolvedValue(mockCandidate);
    mockedUploadCv.mockResolvedValue(candidateWithCv);

    renderForm();
    await fillRequiredFields();

    const file = new File(['dummy content'], 'resume.pdf', {
      type: 'application/pdf',
    });
    const fileInput = screen.getByTestId('cv-file-input') as HTMLInputElement;
    await userEvent.upload(fileInput, file);

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    await waitFor(() => {
      expect(
        screen.getByText(/candidato añadido exitosamente al sistema/i),
      ).toBeInTheDocument();
    });

    expect(mockedCreateCandidate).toHaveBeenCalledTimes(1);
    expect(mockedUploadCv).toHaveBeenCalledWith(1, expect.any(File));
  });

  it('maps server validation errors (400) to form fields', async () => {
    const apiError = new ApiError(400, 'Validation failed', [
      { field: 'firstName', message: 'El nombre no puede estar vacío' },
      { field: 'email', message: 'El email ya está en uso' },
    ]);
    mockedCreateCandidate.mockRejectedValue(apiError);

    renderForm();
    await fillRequiredFields();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    await waitFor(() => {
      expect(
        screen.getByText('El nombre no puede estar vacío'),
      ).toBeInTheDocument();
      expect(screen.getByText('El email ya está en uso')).toBeInTheDocument();
    });
  });

  it('shows notification for duplicate email error (409)', async () => {
    const apiError = new ApiError(
      409,
      'A candidate with this email already exists',
    );
    mockedCreateCandidate.mockRejectedValue(apiError);

    renderForm();
    await fillRequiredFields();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    await waitFor(() => {
      expect(
        screen.getByText(
          /ya existe un candidato con este correo electrónico/i,
        ),
      ).toBeInTheDocument();
    });
  });

  it('shows notification for network errors', async () => {
    mockedCreateCandidate.mockRejectedValue(
      new TypeError('Failed to fetch'),
    );

    renderForm();
    await fillRequiredFields();

    await userEvent.click(
      screen.getByRole('button', { name: /guardar candidato/i }),
    );

    await waitFor(() => {
      expect(
        screen.getByText(
          /error de conexión\. verifique su conexión a internet\./i,
        ),
      ).toBeInTheDocument();
    });
  });

  it('disables submit button during submission', async () => {
    let resolvePromise!: (value: Candidate) => void;
    const pendingPromise = new Promise<Candidate>((resolve) => {
      resolvePromise = resolve;
    });
    mockedCreateCandidate.mockReturnValue(pendingPromise);

    renderForm();
    await fillRequiredFields();

    const submitButton = screen.getByRole('button', {
      name: /guardar candidato/i,
    });
    expect(submitButton).not.toBeDisabled();

    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /guardando\.\.\./i }),
      ).toBeDisabled();
    });

    await act(async () => {
      resolvePromise(mockCandidate);
    });

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /guardar candidato/i }),
      ).not.toBeDisabled();
    });
  });
});
