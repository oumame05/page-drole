// components/Notification.js
import { useEffect } from "react";
import styles from "../styles/Home.module.css";

export default function Notification({ message, type = "info", onClose, duration = 3000 }) {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const typeStyles = {
    success: styles.notificationSuccess,
    error: styles.notificationError,
    warning: styles.notificationWarning,
    info: styles.notificationInfo
  };

  const icons = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️"
  };

  return (
    <div className={`${styles.notification} ${typeStyles[type]}`}>
      <span className={styles.notificationIcon}>{icons[type]}</span>
      <span className={styles.notificationMessage}>{message}</span>
      <button 
        className={styles.notificationClose}
        onClick={onClose}
        aria-label="Fermer"
      >
        ×
      </button>
    </div>
  );
}

