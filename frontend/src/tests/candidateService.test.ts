import { createCandidate, uploadCv } from '../services/candidateService';
import { ApiError, Candidate, CandidateFormData } from '../types/candidate';

const mockCandidate: Candidate = {
  id: 1,
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  phone: '+34 612 345 678',
  address: '123 Main St',
  cvFilePath: null,
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
  education: [],
  workExperience: [],
};

const validFormData: CandidateFormData = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  phone: '+34 612 345 678',
  address: '123 Main St',
};

const mockFetch = jest.fn();
(global as any).fetch = mockFetch;

beforeEach(() => {
  mockFetch.mockReset();
});

describe('createCandidate', () => {
  it('sends POST request with JSON body and returns parsed Candidate', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => mockCandidate,
    } as Response);

    const result = await createCandidate(validFormData);

    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:3010/api/candidates',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validFormData),
      },
    );
    expect(result).toEqual(mockCandidate);
  });

  it('throws ApiError with details on 400 validation error', async () => {
    const errorBody = {
      error: 'Validation failed',
      details: [{ field: 'firstName', message: 'firstName is required' }],
    };

    mockFetch.mockResolvedValue({
      ok: false,
      status: 400,
      json: async () => errorBody,
    } as Response);

    await expect(createCandidate(validFormData)).rejects.toThrow(ApiError);

    try {
      await createCandidate(validFormData);
    } catch (e) {
      const err = e as ApiError;
      expect(err.status).toBe(400);
      expect(err.error).toBe('Validation failed');
      expect(err.details).toEqual(errorBody.details);
    }
  });

  it('throws ApiError on 409 duplicate email', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 409,
      json: async () => ({
        error: 'A candidate with this email already exists',
      }),
    } as Response);

    await expect(createCandidate(validFormData)).rejects.toThrow(ApiError);

    try {
      await createCandidate(validFormData);
    } catch (e) {
      const err = e as ApiError;
      expect(err.status).toBe(409);
      expect(err.error).toBe('A candidate with this email already exists');
    }
  });

  it('throws ApiError on 500 server error', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Internal server error' }),
    } as Response);

    await expect(createCandidate(validFormData)).rejects.toThrow(ApiError);

    try {
      await createCandidate(validFormData);
    } catch (e) {
      const err = e as ApiError;
      expect(err.status).toBe(500);
      expect(err.error).toBe('Internal server error');
    }
  });

  it('propagates network errors as standard Error (not ApiError)', async () => {
    mockFetch.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(createCandidate(validFormData)).rejects.toThrow(TypeError);
    await expect(createCandidate(validFormData)).rejects.not.toThrow(ApiError);
  });
});

describe('uploadCv', () => {
  it('sends multipart POST with FormData and returns updated Candidate', async () => {
    const updatedCandidate = { ...mockCandidate, cvFilePath: 'uploads/cvs/cv.pdf' };
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => updatedCandidate,
    } as Response);

    const file = new File(['dummy'], 'cv.pdf', { type: 'application/pdf' });
    const result = await uploadCv(1, file);

    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:3010/api/candidates/1/cv',
      {
        method: 'POST',
        body: expect.any(FormData),
      },
    );

    const callArgs = mockFetch.mock.calls[0];
    const sentFormData = callArgs[1].body as FormData;
    expect(sentFormData.get('cv')).toEqual(file);
    expect(result).toEqual(updatedCandidate);
  });

  it('throws ApiError on non-OK response', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({ error: 'Candidate not found' }),
    } as Response);

    const file = new File(['dummy'], 'cv.pdf', { type: 'application/pdf' });

    await expect(uploadCv(999, file)).rejects.toThrow(ApiError);

    try {
      await uploadCv(999, file);
    } catch (e) {
      const err = e as ApiError;
      expect(err.status).toBe(404);
      expect(err.error).toBe('Candidate not found');
    }
  });
});

describe('Base URL configuration', () => {
  it('uses REACT_APP_API_URL when set', async () => {
    const originalEnv = process.env.REACT_APP_API_URL;
    process.env.REACT_APP_API_URL = 'https://api.example.com';

    jest.resetModules();
    const localMockFetch = jest.fn();
    (global as any).fetch = localMockFetch;

    const { createCandidate: createCandidateReloaded } = require('../services/candidateService');

    localMockFetch.mockResolvedValue({
      ok: true,
      json: async () => mockCandidate,
    } as Response);

    await createCandidateReloaded(validFormData);

    expect(localMockFetch).toHaveBeenCalledWith(
      'https://api.example.com/api/candidates',
      expect.any(Object),
    );

    process.env.REACT_APP_API_URL = originalEnv;
    (global as any).fetch = mockFetch;
  });
});
