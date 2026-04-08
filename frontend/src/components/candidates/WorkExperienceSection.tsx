import React from 'react';
import styles from './WorkExperienceSection.module.css';

export interface WorkExperienceEntry {
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate: string;
}

export interface WorkExperienceEntryErrors {
  company?: string;
  position?: string;
  description?: string;
  startDate?: string;
  endDate?: string;
}

interface WorkExperienceSectionProps {
  entries: WorkExperienceEntry[];
  errors: WorkExperienceEntryErrors[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onChange: (
    index: number,
    field: keyof WorkExperienceEntry,
    value: string,
  ) => void;
}

const WorkExperienceSection: React.FC<WorkExperienceSectionProps> = ({
  entries,
  errors,
  onAdd,
  onRemove,
  onChange,
}) => {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Experiencia Laboral</legend>

      {entries.map((entry, index) => {
        const entryErrors = errors[index] || {};
        return (
          <fieldset key={index} className={styles.entryFieldset}>
            <legend className={styles.entryLegend}>Experiencia #{index + 1}</legend>

            <div className={styles.fieldGroup}>
              <label htmlFor={`company-${index}`} className={styles.label}>Empresa</label>
              <input
                id={`company-${index}`}
                type="text"
                className={`${styles.input}${entryErrors.company ? ` ${styles.inputError}` : ''}`}
                value={entry.company}
                onChange={(e) => onChange(index, 'company', e.target.value)}
                aria-required="true"
                aria-invalid={entryErrors.company ? 'true' : undefined}
                aria-describedby={entryErrors.company ? `company-${index}-error` : undefined}
              />
              {entryErrors.company && (
                <span role="alert" id={`company-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.company}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`position-${index}`} className={styles.label}>Cargo</label>
              <input
                id={`position-${index}`}
                type="text"
                className={`${styles.input}${entryErrors.position ? ` ${styles.inputError}` : ''}`}
                value={entry.position}
                onChange={(e) => onChange(index, 'position', e.target.value)}
                aria-required="true"
                aria-invalid={entryErrors.position ? 'true' : undefined}
                aria-describedby={entryErrors.position ? `position-${index}-error` : undefined}
              />
              {entryErrors.position && (
                <span role="alert" id={`position-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.position}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`description-${index}`} className={styles.label}>Descripción</label>
              <textarea
                id={`description-${index}`}
                className={`${styles.textarea}${entryErrors.description ? ` ${styles.inputError}` : ''}`}
                value={entry.description}
                onChange={(e) => onChange(index, 'description', e.target.value)}
                aria-invalid={entryErrors.description ? 'true' : undefined}
                aria-describedby={entryErrors.description ? `description-${index}-error` : undefined}
              />
              {entryErrors.description && (
                <span role="alert" id={`description-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.description}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`work-startDate-${index}`} className={styles.label}>Fecha de inicio</label>
              <input
                id={`work-startDate-${index}`}
                type="date"
                className={`${styles.input}${entryErrors.startDate ? ` ${styles.inputError}` : ''}`}
                value={entry.startDate}
                onChange={(e) => onChange(index, 'startDate', e.target.value)}
                aria-required="true"
                aria-invalid={entryErrors.startDate ? 'true' : undefined}
                aria-describedby={entryErrors.startDate ? `work-startDate-${index}-error` : undefined}
              />
              {entryErrors.startDate && (
                <span role="alert" id={`work-startDate-${index}-error`} className={styles.error}>
                  <span className={styles.errorIcon} aria-hidden="true" />
                  {entryErrors.startDate}
                </span>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor={`work-endDate-${index}`} className={styles.label}>Fecha de fin</label>
              <input
                id={`work-endDate-${index}`}
                type="date"
                className={`${styles.input}${entryErrors.endDate ? ` ${styles.inputError}` : ''}`}
                value={entry.endDate}
                onChange={(e) => onChange(index, 'endDate', e.target.value)}
                aria-invalid={entryErrors.endDate ? 'true' : undefined}
                aria-describedby={entryErrors.endDate ? `work-endDate-${index}-error` : undefined}
              />
              {entryErrors.endDate && (
                <span role="alert" id={`work-endDate-${index}-error`} className={styles.error}>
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
        Añadir Experiencia
      </button>
    </fieldset>
  );
};

export default WorkExperienceSection;
