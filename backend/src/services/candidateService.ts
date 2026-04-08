import prisma from '../index';

interface EducationInput {
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string | null;
}

interface WorkExperienceInput {
  company: string;
  position: string;
  description?: string;
  startDate: string;
  endDate?: string | null;
}

interface CreateCandidateInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  education?: EducationInput[];
  workExperience?: WorkExperienceInput[];
}

export async function findCandidateById(id: number) {
  return prisma.candidate.findUnique({
    where: { id },
    include: {
      education: true,
      workExperience: true,
    },
  });
}

export async function updateCandidateCvPath(id: number, cvFilePath: string) {
  return prisma.candidate.update({
    where: { id },
    data: { cvFilePath },
    include: {
      education: true,
      workExperience: true,
    },
  });
}

export async function createCandidate(data: CreateCandidateInput) {
  const candidate = await prisma.candidate.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone || '',
      address: data.address || '',
      education: {
        create: (data.education || []).map((edu) => ({
          institution: edu.institution,
          degree: edu.degree,
          fieldOfStudy: edu.fieldOfStudy || '',
          startDate: new Date(edu.startDate),
          endDate: edu.endDate ? new Date(edu.endDate) : null,
        })),
      },
      workExperience: {
        create: (data.workExperience || []).map((exp) => ({
          company: exp.company,
          position: exp.position,
          description: exp.description || null,
          startDate: new Date(exp.startDate),
          endDate: exp.endDate ? new Date(exp.endDate) : null,
        })),
      },
    },
    include: {
      education: true,
      workExperience: true,
    },
  });

  return candidate;
}
