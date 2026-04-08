import React, { useRef } from 'react';
import styles from './CvUploadSection.module.css';

export interface CvUploadSectionProps {
  file: File | null;
  error: string;
  onFileSelect: (file: File) => void;
  onFileRemove: () => void;
}

const CvUploadSection: React.FC<CvUploadSectionProps> = ({
  file,
  error,
  onFileSelect,
  onFileRemove,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      onFileSelect(selected);
    }
    // Reset input value so selecting the same file again triggers onChange
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleRemove = () => {
    onFileRemove();
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Currículum Vitae</legend>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx"
        onChange={handleChange}
        className={styles.hiddenInput}
        data-testid="cv-file-input"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? 'cv-error' : undefined}
      />
      <button type="button" onClick={handleClick} className={styles.selectButton}>
        Seleccionar archivo
      </button>
      <p className={styles.hint}>Tamaño máximo: 5 MB</p>
      {file && (
        <div className={styles.fileInfo}>
          <span className={styles.fileName}>{file.name}</span>
          <button type="button" onClick={handleRemove} className={styles.removeButton}>
            Quitar archivo
          </button>
        </div>
      )}
      {error && (
        <p role="alert" id="cv-error" className={styles.error}>
          <span className={styles.errorIcon} aria-hidden="true" />
          {error}
        </p>
      )}
    </fieldset>
  );
};

export default CvUploadSection;
