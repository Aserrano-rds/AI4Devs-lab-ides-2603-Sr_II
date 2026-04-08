interface ValidationError {
  field: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s\-().]{7,20}$/;

export function validateCandidate(data: any): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.firstName || typeof data.firstName !== 'string' || !data.firstName.trim()) {
    errors.push({ field: 'firstName', message: 'El nombre es obligatorio' });
  }

  if (!data.lastName || typeof data.lastName !== 'string' || !data.lastName.trim()) {
    errors.push({ field: 'lastName', message: 'El apellido es obligatorio' });
  }

  if (!data.email || typeof data.email !== 'string' || !data.email.trim()) {
    errors.push({ field: 'email', message: 'El correo electrónico es obligatorio' });
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.push({ field: 'email', message: 'El formato del correo electrónico no es válido' });
  }

  if (data.phone !== undefined && data.phone !== null && data.phone !== '') {
    if (typeof data.phone !== 'string' || !PHONE_REGEX.test(data.phone)) {
      errors.push({ field: 'phone', message: 'El formato del teléfono no es válido' });
    }
  }

  if (Array.isArray(data.education)) {
    data.education.forEach((edu: any, index: number) => {
      if (!edu.institution || typeof edu.institution !== 'string' || !edu.institution.trim()) {
        errors.push({ field: `education[${index}].institution`, message: 'La institución es obligatoria' });
      }
      if (!edu.degree || typeof edu.degree !== 'string' || !edu.degree.trim()) {
        errors.push({ field: `education[${index}].degree`, message: 'El título es obligatorio' });
      }
      if (!edu.startDate) {
        errors.push({ field: `education[${index}].startDate`, message: 'La fecha de inicio es obligatoria' });
      }
    });
  }

  if (Array.isArray(data.workExperience)) {
    data.workExperience.forEach((exp: any, index: number) => {
      if (!exp.company || typeof exp.company !== 'string' || !exp.company.trim()) {
        errors.push({ field: `workExperience[${index}].company`, message: 'La empresa es obligatoria' });
      }
      if (!exp.position || typeof exp.position !== 'string' || !exp.position.trim()) {
        errors.push({ field: `workExperience[${index}].position`, message: 'El puesto es obligatorio' });
      }
      if (!exp.startDate) {
        errors.push({ field: `workExperience[${index}].startDate`, message: 'La fecha de inicio es obligatoria' });
      }
    });
  }

  return errors;
}
