import React from 'react';
import styles from './EducationSection.module.css';

export interface EducationEntry {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
}

export interface EducationEntryErrors {
  institution?: string;
  degree?: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
}

interface EducationSectionProps {
  entries: EducationEntry[];
  errors: EducationEntryErrors[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onChange: (index: number, field: keyof EducationEntry, value: string) => void;
}

const EducationSection: React.FC<EducationSectionProps> = ({
  entries,
  errors,
  onAdd,
  onRemove,
  onChange,
}) => {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Educación</legend>

      {entries.map((entry, index) => {
        const entryErrors = errors[index] || {};
        return (
          <fieldset key={index} className={styles.entryFieldset}>
            <legend className={styles.entryLegend}>Educación #{index + 1}</legend>

            <div className={styles.fieldGroup}>
              <label htmlFor={`institution-${index}`} className={styles.label}>Institución</label>
              <input
                id={`institution-${index}`}
                type="text"
                className={`${styles.input}${entryErrors.institution ? ` ${styles.inputError}` : ''}`}
                value={entry.institution}
                onChange={(e) => onChange(index, 'institution', e.target.value)}
                aria-required="true"
                aria-invalid={entryErrors.institution ? 'true' : undefined}
                aria-describedby={entryErrors.institution ? `institution-${index}-error` : undefined}
              />
              {entryErrors.institution && (
                <span role="alert" id={`institution-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.institution}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`degree-${index}`} className={styles.label}>Título</label>
              <input
                id={`degree-${index}`}
                type="text"
                className={`${styles.input}${entryErrors.degree ? ` ${styles.inputError}` : ''}`}
                value={entry.degree}
                onChange={(e) => onChange(index, 'degree', e.target.value)}
                aria-required="true"
                aria-invalid={entryErrors.degree ? 'true' : undefined}
                aria-describedby={entryErrors.degree ? `degree-${index}-error` : undefined}
              />
              {entryErrors.degree && (
                <span role="alert" id={`degree-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.degree}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`fieldOfStudy-${index}`} className={styles.label}>Campo de estudio</label>
              <input
                id={`fieldOfStudy-${index}`}
                type="text"
                className={`${styles.input}${entryErrors.fieldOfStudy ? ` ${styles.inputError}` : ''}`}
                value={entry.fieldOfStudy}
                onChange={(e) => onChange(index, 'fieldOfStudy', e.target.value)}
                aria-invalid={entryErrors.fieldOfStudy ? 'true' : undefined}
                aria-describedby={entryErrors.fieldOfStudy ? `fieldOfStudy-${index}-error` : undefined}
              />
              {entryErrors.fieldOfStudy && (
                <span role="alert" id={`fieldOfStudy-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.fieldOfStudy}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`edu-startDate-${index}`} className={styles.label}>Fecha de inicio</label>
              <input
                id={`edu-startDate-${index}`}
                type="date"
                className={`${styles.input}${entryErrors.startDate ? ` ${styles.inputError}` : ''}`}
                value={entry.startDate}
                onChange={(e) => onChange(index, 'startDate', e.target.value)}
                aria-required="true"
                aria-invalid={entryErrors.startDate ? 'true' : undefined}
                aria-describedby={entryErrors.startDate ? `edu-startDate-${index}-error` : undefined}
              />
              {entryErrors.startDate && (
                <span role="alert" id={`edu-startDate-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.startDate}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`edu-endDate-${index}`} className={styles.label}>Fecha de fin</label>
              <input
                id={`edu-endDate-${index}`}
                type="date"
                className={`${styles.input}${entryErrors.endDate ? ` ${styles.inputError}` : ''}`}
                value={entry.endDate}
                onChange={(e) => onChange(index, 'endDate', e.target.value)}
                aria-invalid={entryErrors.endDate ? 'true' : undefined}
                aria-describedby={entryErrors.endDate ? `edu-endDate-${index}-error` : undefined}
              />
              {entryErrors.endDate && (
                <span role="alert" id={`edu-endDate-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.endDate}
                </span>
              )}
            </div>

            <button type="button" onClick={() => onRemove(index)} className={styles.removeButton}>
              Eliminar
            </button>
          </fieldset>
        );
      })}

      <button type="button" onClick={onAdd} className={styles.addButton}>
        Añadir Educación
      </button>
    </fieldset>
  );
};

export default EducationSection;
