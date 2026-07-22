import React, { useState } from 'react';
import styles from './TransferDashboard.module.css';
import { ArrowLeft, Send, AlertTriangle } from 'lucide-react';

export default function TransferDashboard({ bank, config, onBack }) {
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [account, setAccount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showError, setShowError] = useState(false);

  const formatAmount = (value) => {
    const digits = value.replace(/\D/g, '');
    if (!digits) return '';
    return new Intl.NumberFormat('es-CO').format(parseInt(digits, 10));
  };

  const handleAmountChange = (e) => {
    const formatted = formatAmount(e.target.value);
    setAmount(formatted);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (amount && name && account) {
      setIsSubmitting(true);
      // Simulate network request
      setTimeout(() => {
        setIsSubmitting(false);
        setShowError(true);
      }, 2500); // 2.5 seconds of tension
    }
  };

  let bankName, headerClass, btnClass, spinnerClass;
  
  if (bank === 'bancolombia') {
    bankName = 'Bancolombia';
    headerClass = styles.bancolombiaHeader;
    btnClass = styles.bancolombiaBtn;
    spinnerClass = styles.bancolombiaSpinner;
  } else if (bank === 'davivienda') {
    bankName = 'Davivienda';
    headerClass = styles.daviviendaHeader;
    btnClass = styles.daviviendaBtn;
    spinnerClass = styles.daviviendaSpinner;
  } else {
    bankName = 'Wells Fargo';
    headerClass = styles.wellsfargoHeader;
    btnClass = styles.wellsfargoBtn;
    spinnerClass = styles.wellsfargoSpinner;
  }
  
  const currencySymbol = config.currency === 'USD' ? 'US$' : '$';

  return (
    <>
      <div className={`${styles.dashboardContainer} animate-fade-in`}>
        <div className={`${styles.header} ${headerClass}`}>
          <button className={styles.backBtn} onClick={onBack} disabled={isSubmitting}>
            <ArrowLeft size={24} />
          </button>
          <div className={styles.headerTitle}>Transferencia {bankName}</div>
        </div>

        <form className={styles.formContent} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="amount">Valor a transferir</label>
            <div className={styles.amountWrapper}>
              <span className={styles.currencySymbol}>{currencySymbol}</span>
              <input 
                type="text" 
                id="amount" 
                className={styles.amountInput}
                style={{ paddingLeft: config.currency === 'USD' ? '3.5rem' : '2.5rem' }}
                value={amount}
                onChange={handleAmountChange}
                placeholder="0"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="name">Nombre del destinatario</label>
            <input 
              type="text" 
              id="name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Juan Pérez"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="account">Número de cuenta</label>
            <input 
              type="text" 
              id="account" 
              value={account}
              onChange={(e) => setAccount(e.target.value.replace(/\D/g, ''))}
              placeholder="Ej. 123456789"
              required
              disabled={isSubmitting}
            />
          </div>

          <button type="submit" className={`${styles.transferBtn} ${btnClass}`} disabled={isSubmitting}>
            <Send size={20} />
            {isSubmitting ? 'Procesando...' : 'Transferir dinero'}
          </button>
        </form>
      </div>

      {isSubmitting && (
        <div className={styles.loadingOverlay}>
          <div className={`${styles.spinner} ${spinnerClass}`}></div>
          <div className={styles.loadingText}>Transfiriendo...</div>
        </div>
      )}

      {showError && (
        <div className={styles.modalOverlay} onClick={() => setShowError(false)}>
          <div className={`${styles.errorModal} animate-fade-in`} onClick={e => e.stopPropagation()}>
            <div className={styles.errorIconWrapper}>
              <AlertTriangle size={56} strokeWidth={1.5} />
            </div>
            <h3 className={styles.errorTitle}>Atención</h3>
            <p className={styles.errorMessage}>{config.errorMessage}</p>
            <button className={styles.closeModalBtn} onClick={() => {
              setShowError(false);
              onBack(true);
            }}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
