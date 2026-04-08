import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import PersonalInfoSection, {
  PersonalInfoValues,
  PersonalInfoErrors,
} from './PersonalInfoSection';
import EducationSection, {
  EducationEntry,
  EducationEntryErrors,
} from './EducationSection';
import WorkExperienceSection, {
  WorkExperienceEntry,
  WorkExperienceEntryErrors,
} from './WorkExperienceSection';
import CvUploadSection from './CvUploadSection';
import Notification from '../common/Notification';
import { createCandidate, uploadCv } from '../../services/candidateService';
import { ApiError, CandidateFormData } from '../../types/candidate';
import styles from './CandidateForm.module.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialValues: PersonalInfoValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
};

const emptyEducationEntry: EducationEntry = {
  institution: '',
  degree: '',
  fieldOfStudy: '',
  startDate: '',
  endDate: '',
};

const emptyWorkExperienceEntry: WorkExperienceEntry = {
  company: '',
  position: '',
  description: '',
  startDate: '',
  endDate: '',
};

function validatePersonalInfo(values: PersonalInfoValues): PersonalInfoErrors {
  const errors: PersonalInfoErrors = {};

  if (!values.firstName.trim()) {
    errors.firstName = 'El nombre es obligatorio';
  }
  if (!values.lastName.trim()) {
    errors.lastName = 'El apellido es obligatorio';
  }
  if (!values.email.trim()) {
    errors.email = 'El correo electrónico es obligatorio';
  } else if (!EMAIL_REGEX.test(values.email)) {
    errors.email = 'El formato del correo electrónico no es válido';
  }

  return errors;
}

function validateEducation(
  entries: EducationEntry[],
): EducationEntryErrors[] {
  return entries.map((entry) => {
    const entryErrors: EducationEntryErrors = {};
    if (!entry.institution.trim()) {
      entryErrors.institution = 'La institución es obligatoria';
    }
    if (!entry.degree.trim()) {
      entryErrors.degree = 'El título es obligatorio';
    }
    if (!entry.startDate) {
      entryErrors.startDate = 'La fecha de inicio es obligatoria';
    }
    return entryErrors;
  });
}

function validateWorkExperience(
  entries: WorkExperienceEntry[],
): WorkExperienceEntryErrors[] {
  return entries.map((entry) => {
    const entryErrors: WorkExperienceEntryErrors = {};
    if (!entry.company.trim()) {
      entryErrors.company = 'La empresa es obligatoria';
    }
    if (!entry.position.trim()) {
      entryErrors.position = 'El cargo es obligatorio';
    }
    if (!entry.startDate) {
      entryErrors.startDate = 'La fecha de inicio es obligatoria';
    }
    return entryErrors;
  });
}

interface NotificationState {
  type: 'success' | 'error';
  message: string;
}

const CandidateForm: React.FC = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState<PersonalInfoValues>(initialValues);
  const [errors, setErrors] = useState<PersonalInfoErrors>({});
  const [education, setEducation] = useState<EducationEntry[]>([]);
  const [educationErrors, setEducationErrors] = useState<
    EducationEntryErrors[]
  >([]);
  const [workExperience, setWorkExperience] = useState<WorkExperienceEntry[]>(
    [],
  );
  const [workExperienceErrors, setWorkExperienceErrors] = useState<
    WorkExperienceEntryErrors[]
  >([]);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<NotificationState | null>(
    null,
  );

  const handleCloseNotification = useCallback(() => {
    setNotification(null);
  }, []);

  const handleChange = (field: keyof PersonalInfoValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddEducation = () => {
    setEducation((prev) => [...prev, { ...emptyEducationEntry }]);
  };

  const handleRemoveEducation = (index: number) => {
    setEducation((prev) => prev.filter((_, i) => i !== index));
    setEducationErrors((prev) => prev.filter((_, i) => i !== index));
  };

  const handleEducationChange = (
    index: number,
    field: keyof EducationEntry,
    value: string,
  ) => {
    setEducation((prev) =>
      prev.map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry,
      ),
    );
  };

  const handleAddWorkExperience = () => {
    setWorkExperience((prev) => [...prev, { ...emptyWorkExperienceEntry }]);
  };

  const handleRemoveWorkExperience = (index: number) => {
    setWorkExperience((prev) => prev.filter((_, i) => i !== index));
    setWorkExperienceErrors((prev) => prev.filter((_, i) => i !== index));
  };

  const handleWorkExperienceChange = (
    index: number,
    field: keyof WorkExperienceEntry,
    value: string,
  ) => {
    setWorkExperience((prev) =>
      prev.map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry,
      ),
    );
  };

  const handleCvFileSelect = (file: File) => {
    const ext = file.name.lastIndexOf('.') >= 0
      ? file.name.slice(file.name.lastIndexOf('.')).toLowerCase()
      : '';
    if (ext !== '.pdf' && ext !== '.docx') {
      setCvFile(null);
      setCvError('Solo se permiten archivos PDF o DOCX');
      return;
    }
    setCvFile(file);
    setCvError('');
  };

  const handleCvFileRemove = () => {
    setCvFile(null);
    setCvError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const personalErrors = validatePersonalInfo(values);
    const eduErrors = validateEducation(education);
    const workExpErrors = validateWorkExperience(workExperience);
    setErrors(personalErrors);
    setEducationErrors(eduErrors);
    setWorkExperienceErrors(workExpErrors);

    const hasPersonalErrors = Object.keys(personalErrors).length > 0;
    const hasEducationErrors = eduErrors.some(
      (err) => Object.keys(err).length > 0,
    );
    const hasWorkExperienceErrors = workExpErrors.some(
      (err) => Object.keys(err).length > 0,
    );

    if (hasPersonalErrors || hasEducationErrors || hasWorkExperienceErrors) {
      return;
    }

    setIsSubmitting(true);
    setNotification(null);

    try {
      const formData: CandidateFormData = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone || undefined,
        address: values.address || undefined,
        education:
          education.length > 0
            ? education.map((entry) => ({
                institution: entry.institution,
                degree: entry.degree,
                fieldOfStudy: entry.fieldOfStudy || undefined,
                startDate: entry.startDate,
                endDate: entry.endDate || undefined,
              }))
            : undefined,
        workExperience:
          workExperience.length > 0
            ? workExperience.map((entry) => ({
                company: entry.company,
                position: entry.position,
                description: entry.description || undefined,
                startDate: entry.startDate,
                endDate: entry.endDate || undefined,
              }))
            : undefined,
      };

      const candidate = await createCandidate(formData);

      if (cvFile) {
        await uploadCv(candidate.id, cvFile);
      }

      setNotification({
        type: 'success',
        message: 'Candidato añadido exitosamente al sistema',
      });

      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 400 && error.details) {
          const fieldErrors: PersonalInfoErrors = {};
          for (const detail of error.details) {
            if (detail.field in initialValues) {
              fieldErrors[detail.field as keyof PersonalInfoErrors] =
                detail.message;
            }
          }
          setErrors((prev) => ({ ...prev, ...fieldErrors }));
        } else if (error.status === 409) {
          setNotification({
            type: 'error',
            message: 'Ya existe un candidato con este correo electrónico',
          });
        } else {
          setNotification({
            type: 'error',
            message:
              'Error del servidor. Por favor, inténtelo de nuevo más tarde.',
          });
        }
      } else if (error instanceof TypeError) {
        setNotification({
          type: 'error',
          message: 'Error de conexión. Verifique su conexión a internet.',
        });
      } else {
        setNotification({
          type: 'error',
          message:
            'Error del servidor. Por favor, inténtelo de nuevo más tarde.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={handleCloseNotification}
        />
      )}
      <PersonalInfoSection
        values={values}
        errors={errors}
        onChange={handleChange}
      />
      <EducationSection
        entries={education}
        errors={educationErrors}
        onAdd={handleAddEducation}
        onRemove={handleRemoveEducation}
        onChange={handleEducationChange}
      />
      <WorkExperienceSection
        entries={workExperience}
        errors={workExperienceErrors}
        onAdd={handleAddWorkExperience}
        onRemove={handleRemoveWorkExperience}
        onChange={handleWorkExperienceChange}
      />
      <CvUploadSection
        file={cvFile}
        error={cvError}
        onFileSelect={handleCvFileSelect}
        onFileRemove={handleCvFileRemove}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className={styles.submitButton}
      >
        {isSubmitting ? 'Guardando...' : 'Guardar candidato'}
      </button>
    </form>
  );
};

export default CandidateForm;
