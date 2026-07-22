import React from 'react';
import styles from './BankSelection.module.css';
import { Building2, Wallet } from 'lucide-react';

export default function BankSelection({ onSelectBank }) {
  return (
    <div className={`${styles.selectionContainer} animate-fade-in`}>
      <h2 className={styles.title}>Seleccione el banco de origen</h2>
      
      <div className={styles.optionsGrid}>
        <div 
          className={`${styles.bankCard} ${styles.bancolombia}`}
          onClick={() => onSelectBank('bancolombia')}
        >
          <Building2 size={48} color="var(--bancolombia-primary)" />
          <div className={styles.bancolombiaLogo}>Bancolombia</div>
          <div className={styles.cardText}>Transferencia desde Bancolombia</div>
        </div>

        <div 
          className={`${styles.bankCard} ${styles.davivienda}`}
          onClick={() => onSelectBank('davivienda')}
        >
          <Wallet size={48} color="var(--davivienda-primary)" />
          <div className={styles.daviviendaLogo}>Davivienda</div>
          <div className={styles.cardText}>Transferencia desde Davivienda</div>
        </div>

        <div 
          className={`${styles.bankCard} ${styles.wellsfargo}`}
          onClick={() => onSelectBank('wellsfargo')}
        >
          <Building2 size={48} color="var(--wellsfargo-primary)" />
          <div className={styles.wellsfargoLogo}>Wells Fargo</div>
          <div className={styles.cardText}>Transferencia desde Wells Fargo</div>
        </div>
      </div>
    </div>
  );
}
