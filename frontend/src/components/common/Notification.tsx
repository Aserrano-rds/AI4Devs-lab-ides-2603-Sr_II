import React, { useEffect } from 'react';
import styles from './Notification.module.css';

interface NotificationProps {
  type: 'success' | 'error';
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({
  type,
  message,
  onClose,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const typeClass = type === 'success' ? styles.success : styles.error;

  return (
    <div
      role="alert"
      className={`${styles.notification} ${typeClass}`}
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar notificación"
        className={styles.closeButton}
      >
        X
      </button>
    </div>
  );
};

export default Notification;
