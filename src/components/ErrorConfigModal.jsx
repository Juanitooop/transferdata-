import React, { useState } from 'react';
import styles from './ErrorConfigModal.module.css';
import { Settings } from 'lucide-react';

export default function ErrorConfigModal({ onCancel, onConfirm }) {
  const [currency, setCurrency] = useState('COP');
  const [errorType, setErrorType] = useState('1');
  const [customError, setCustomError] = useState('');

  const PREDEFINED_ERRORS = {
    '1': 'No se puede realizar esta transferencia. La cuenta que vas a transferir esta bloqueada o tiene inconvenientes.',
    '2': 'No se pudo transferir y su cuenta ha sido bloqueada.',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalErrorMsg = errorType === 'custom' ? customError : PREDEFINED_ERRORS[errorType];
    onConfirm({ currency, errorMessage: finalErrorMsg });
  };

  return (
    <div className={`${styles.modalOverlay} animate-fade-in`}>
      <div className={styles.configCard}>
        <div className={styles.header}>
          <Settings className={styles.headerIcon} />
          <h2 className={styles.title}>Configuración del Simulador</h2>
        </div>
        
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="currency">Moneda de Transferencia</label>
            <select 
              id="currency" 
              className={styles.select}
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="COP">Pesos Colombianos (COP)</option>
              <option value="USD">Dólares (USD)</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="errorType">Motivo del Error (Al intentar transferir)</label>
            <select 
              id="errorType" 
              className={styles.select}
              value={errorType}
              onChange={(e) => setErrorType(e.target.value)}
            >
              <option value="1">La cuenta que vas a transferir está bloqueada</option>
              <option value="2">No se pudo transferir y su cuenta ha sido bloqueada</option>
              <option value="custom">Escribir un error personalizado...</option>
            </select>
          </div>

          {errorType === 'custom' && (
            <div className={`${styles.inputGroup} animate-fade-in`}>
              <label htmlFor="customError">Escribe el mensaje de error</label>
              <textarea 
                id="customError"
                className={`${styles.input} ${styles.textarea}`}
                value={customError}
                onChange={(e) => setCustomError(e.target.value)}
                placeholder="Ej. Error interno del servidor. Código: 503"
                required
              />
            </div>
          )}

          <div className={styles.actions}>
            <button type="button" className={`${styles.btn} ${styles.cancelBtn}`} onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className={`${styles.btn} ${styles.submitBtn}`}>
              Continuar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
