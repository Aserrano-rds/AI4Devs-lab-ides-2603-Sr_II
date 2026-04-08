import React from 'react';
import CandidateForm from '../components/candidates/CandidateForm';
import styles from './AddCandidate.module.css';

const AddCandidate: React.FC = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Añadir Candidato</h1>
      <CandidateForm />
    </div>
  );
};

export default AddCandidate;
