import React from 'react';
import styles from './PersonalInfoSection.module.css';

export interface PersonalInfoValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}

export interface PersonalInfoErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
}

interface PersonalInfoSectionProps {
  values: PersonalInfoValues;
  errors: PersonalInfoErrors;
  onChange: (field: keyof PersonalInfoValues, value: string) => void;
}

const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({
  values,
  errors,
  onChange,
}) => {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Datos Personales</legend>

      <div className={styles.fieldGroup}>
        <label htmlFor="firstName" className={styles.label}>Nombre</label>
        <input
          id="firstName"
          type="text"
          className={`${styles.input}${errors.firstName ? ` ${styles.inputError}` : ''}`}
          value={values.firstName}
          onChange={(e) => onChange('firstName', e.target.value)}
          aria-required="true"
          aria-invalid={errors.firstName ? 'true' : undefined}
          aria-describedby={errors.firstName ? 'firstName-error' : undefined}
        />
        {errors.firstName && (
          <span role="alert" id="firstName-error" className={styles.error}>
            <span className={styles.errorIcon} aria-hidden="true" />
            {errors.firstName}
          </span>
        )}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="lastName" className={styles.label}>Apellido</label>
        <input
          id="lastName"
          type="text"
          className={`${styles.input}${errors.lastName ? ` ${styles.inputError}` : ''}`}
          value={values.lastName}
          onChange={(e) => onChange('lastName', e.target.value)}
          aria-required="true"
          aria-invalid={errors.lastName ? 'true' : undefined}
          aria-describedby={errors.lastName ? 'lastName-error' : undefined}
        />
        {errors.lastName && (
          <span role="alert" id="lastName-error" className={styles.error}>
            <span className={styles.errorIcon} aria-hidden="true" />
            {errors.lastName}
          </span>
        )}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="email" className={styles.label}>Correo electrónico</label>
        <input
          id="email"
          type="email"
          className={`${styles.input}${errors.email ? ` ${styles.inputError}` : ''}`}
          value={values.email}
          onChange={(e) => onChange('email', e.target.value)}
          aria-required="true"
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <span role="alert" id="email-error" className={styles.error}>
            <span className={styles.errorIcon} aria-hidden="true" />
            {errors.email}
          </span>
        )}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="phone" className={styles.label}>Teléfono</label>
        <input
          id="phone"
          type="tel"
          className={`${styles.input}${errors.phone ? ` ${styles.inputError}` : ''}`}
          value={values.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          aria-invalid={errors.phone ? 'true' : undefined}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
        />
        {errors.phone && (
          <span role="alert" id="phone-error" className={styles.error}>
            <span className={styles.errorIcon} aria-hidden="true" />
            {errors.phone}
          </span>
        )}
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="address" className={styles.label}>Dirección</label>
        <textarea
          id="address"
          className={`${styles.textarea}${errors.address ? ` ${styles.inputError}` : ''}`}
          value={values.address}
          onChange={(e) => onChange('address', e.target.value)}
          aria-invalid={errors.address ? 'true' : undefined}
          aria-describedby={errors.address ? 'address-error' : undefined}
        />
        {errors.address && (
          <span role="alert" id="address-error" className={styles.error}>
            <span className={styles.errorIcon} aria-hidden="true" />
            {errors.address}
          </span>
        )}
      </div>
    </fieldset>
  );
};

export default PersonalInfoSection;
