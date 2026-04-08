export interface Education {
  id: number;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string | null;
  candidateId: number;
}

export interface WorkExperience {
  id: number;
  company: string;
  position: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  candidateId: number;
}

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cvFilePath: string | null;
  createdAt: string;
  updatedAt: string;
  education: Education[];
  workExperience: WorkExperience[];
}

export interface EducationInput {
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
}

export interface WorkExperienceInput {
  company: string;
  position: string;
  description?: string;
  startDate: string;
  endDate?: string;
}

export interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education?: EducationInput[];
  workExperience?: WorkExperienceInput[];
}

export class ApiError extends Error {
  status: number;
  error: string;
  details?: Array<{ field: string; message: string }>;

  constructor(
    status: number,
    error: string,
    details?: Array<{ field: string; message: string }>,
  ) {
    super(error);
    this.name = 'ApiError';
    this.status = status;
    this.error = error;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
