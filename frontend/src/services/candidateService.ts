import { Candidate, CandidateFormData, ApiError } from '../types/candidate';

const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:3010';

async function handleResponse(response: Response): Promise<Candidate> {
  if (!response.ok) {
    const body = await response.json();
    throw new ApiError(response.status, body.error, body.details);
  }
  return response.json();
}

export async function createCandidate(
  data: CandidateFormData,
): Promise<Candidate> {
  const response = await fetch(`${API_BASE_URL}/api/candidates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function uploadCv(
  candidateId: number,
  file: File,
): Promise<Candidate> {
  const formData = new FormData();
  formData.append('cv', file);

  const response = await fetch(
    `${API_BASE_URL}/api/candidates/${candidateId}/cv`,
    {
      method: 'POST',
      body: formData,
    },
  );
  return handleResponse(response);
}
