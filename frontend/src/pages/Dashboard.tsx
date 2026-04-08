import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Dashboard.module.css';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Panel del Reclutador</h1>
      <button
        onClick={() => navigate('/candidates/add')}
        className={styles.addButton}
      >
        Añadir Candidato
      </button>
    </div>
  );
};

export default Dashboard;
