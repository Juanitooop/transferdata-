import React, { useState } from 'react';
import styles from './BankSetupDashboard.module.css';
import { 
  ArrowLeft, Send, SendHorizontal, CreditCard, PieChart, ShieldCheck, 
  HelpCircle, Home, FileText, Settings, Bell, Search, LogOut, AlertTriangle 
} from 'lucide-react';

export default function BankSetupDashboard({ bank, isAccountBlocked, errorMessage, initialData, onBack, onSetupComplete, onStartTransfer }) {
  const [isSetupComplete, setIsSetupComplete] = useState(!!initialData);
  const [balance, setBalance] = useState(initialData?.balance || '');
  const [accountName, setAccountName] = useState(initialData?.accountName || '');
  
  // Error Config State
  const [currency, setCurrency] = useState('COP');
  const [errorType, setErrorType] = useState('1');
  const [customError, setCustomError] = useState('');

  const PREDEFINED_ERRORS = {
    '1': 'No se puede realizar esta transferencia. La cuenta que vas a transferir está bloqueada o tiene inconvenientes.',
    '2': 'No se pudo transferir y su cuenta ha sido bloqueada.',
  };

  const formatBalance = (value) => {
    const digits = value.replace(/\D/g, '');
    if (!digits) return '';
    return new Intl.NumberFormat('es-CO').format(parseInt(digits, 10));
  };

  let bankName, brandClass, navActiveClass, cardClass, functionalClass, iconWrapperClass, setupHeaderClass, setupBtnClass;
  
  if (bank === 'bancolombia') {
    bankName = 'Bancolombia';
    brandClass = styles.bancolombiaBrand;
    navActiveClass = styles.bancolombiaNavActive;
    cardClass = styles.bancolombiaCard;
    functionalClass = styles.bancolombiaFunctional;
    iconWrapperClass = styles.bancolombiaIconWrapper;
    setupHeaderClass = styles.bancolombiaBtn;
    setupBtnClass = styles.bancolombiaBtn;
  } else if (bank === 'davivienda') {
    bankName = 'Davivienda';
    brandClass = styles.daviviendaBrand;
    navActiveClass = styles.daviviendaNavActive;
    cardClass = styles.daviviendaCard;
    functionalClass = styles.daviviendaFunctional;
    iconWrapperClass = styles.daviviendaIconWrapper;
    setupHeaderClass = styles.daviviendaBtn;
    setupBtnClass = styles.daviviendaBtn;
  } else {
    bankName = 'Wells Fargo';
    brandClass = styles.wellsfargoBrand;
    navActiveClass = styles.wellsfargoNavActive;
    cardClass = styles.wellsfargoCard;
    functionalClass = styles.wellsfargoFunctional;
    iconWrapperClass = styles.wellsfargoIconWrapper;
    setupHeaderClass = styles.wellsfargoBtn;
    setupBtnClass = styles.wellsfargoBtn;
  }
  
  let functionalIconColor = 'white';
  if (bank === 'bancolombia') {
    functionalIconColor = 'black';
  } else if (bank === 'wellsfargo') {
    functionalIconColor = 'var(--wellsfargo-secondary)'; // Yellow icon
  }

  const handleSetupSubmit = (e) => {
    e.preventDefault();
    if (balance && accountName) {
      setIsSetupComplete(true);
      const finalErrorMsg = errorType === 'custom' ? customError : PREDEFINED_ERRORS[errorType];
      if (onSetupComplete) {
        onSetupComplete({ currency, errorMessage: finalErrorMsg }, { accountName, balance });
      }
    }
  };

  // 1. Render Setup Modal if not complete
  if (!isSetupComplete) {
    return (
      <div className={`${styles.setupModalOverlay} animate-fade-in`}>
        <div className={styles.setupContainer}>
          <div className={`${styles.setupHeader} ${setupHeaderClass}`}>
            <button style={{background:'none', border:'none', color:'white', cursor:'pointer'}} onClick={onBack}>
              <ArrowLeft size={24} />
            </button>
            <h2 style={{fontSize: '1.25rem', fontWeight: 600}}>Configurar Cuenta y Error</h2>
          </div>
          <form className={styles.setupContent} onSubmit={handleSetupSubmit} style={{maxHeight: '80vh', overflowY: 'auto'}}>
            <div className={styles.inputGroup}>
              <label htmlFor="accountName">Nombre del titular</label>
              <input 
                type="text" 
                id="accountName" 
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="Ej. JUAN PEREZ"
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="balance">Saldo disponible</label>
              <input 
                type="text" 
                id="balance" 
                value={balance}
                onChange={(e) => setBalance(formatBalance(e.target.value))}
                placeholder="0"
                required
              />
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #e3e8ee', margin: '1rem 0' }} />
            <h3 style={{fontSize: '1rem', fontWeight: 600, color: '#1a1f36', marginBottom: '-0.5rem'}}>Configuración de la simulación</h3>

            <div className={styles.inputGroup}>
              <label htmlFor="currency">Moneda de Transferencia</label>
              <select 
                id="currency" 
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                style={{padding: '1rem', borderRadius: '8px', border: '1px solid #e3e8ee', backgroundColor: '#fafafa', fontSize: '1rem'}}
              >
                <option value="COP">Pesos Colombianos (COP)</option>
                <option value="USD">Dólares (USD)</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="errorType">Motivo del Error (Al transferir)</label>
              <select 
                id="errorType" 
                value={errorType}
                onChange={(e) => setErrorType(e.target.value)}
                style={{padding: '1rem', borderRadius: '8px', border: '1px solid #e3e8ee', backgroundColor: '#fafafa', fontSize: '1rem'}}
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
                  value={customError}
                  onChange={(e) => setCustomError(e.target.value)}
                  placeholder="Ej. Error interno del servidor. Código: 503"
                  required
                  style={{padding: '1rem', borderRadius: '8px', border: '1px solid #e3e8ee', backgroundColor: '#fafafa', fontSize: '1rem', minHeight: '80px', resize: 'vertical'}}
                />
              </div>
            )}

            <button type="submit" className={`${styles.continueBtn} ${setupBtnClass}`}>
              Ingresar a {bankName}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. Render PC Dashboard if complete
  return (
    <div className={`${styles.pcLayout} animate-fade-in`}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={`${styles.sidebarHeader} ${brandClass}`}>
          {bankName}
        </div>
        <nav className={styles.navMenu}>
          <div className={`${styles.navItem} ${navActiveClass}`}>
            <Home size={20} /> Inicio
          </div>
          <div className={styles.navItem} onClick={() => alert('Próximamente')}>
            <FileText size={20} /> Extractos
          </div>
          <div className={styles.navItem} onClick={() => alert('Próximamente')}>
            <CreditCard size={20} /> Mis Productos
          </div>
          <div className={styles.navItem} onClick={() => alert('Próximamente')}>
            <PieChart size={20} /> Resumen financiero
          </div>
        </nav>
        <div className={styles.bottomNav}>
          <div className={styles.navItem} onClick={() => alert('Próximamente')}>
            <Settings size={20} /> Ajustes
          </div>
          <div className={styles.navItem} onClick={() => {
            setIsSetupComplete(false);
            onBack();
          }}>
            <LogOut size={20} /> Cerrar Sesión
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className={styles.mainArea}>
        {/* Topbar */}
        <header className={styles.topbar}>
          <div className={styles.welcomeText}>Portal Transaccional</div>
          <div className={styles.topbarRight}>
            <button className={styles.iconBtn}><Search size={20} /></button>
            <button className={styles.iconBtn}><Bell size={20} /></button>
            <div className={styles.userProfile}>
              <span>{accountName.split(' ')[0]}</span>
              <div className={styles.avatar}>
                {accountName.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className={styles.contentWrapper}>
          {isAccountBlocked && (
            <div className={`${styles.blockedBanner} animate-fade-in`}>
              <AlertTriangle className={styles.blockedBannerIcon} size={28} />
              <div>
                <h4 className={styles.blockedBannerTitle}>Atención - Cuenta Bloqueada</h4>
                <p className={styles.blockedBannerText}>Su cuenta se encuentra bloqueada por motivos de seguridad. Le daremos más información en breve.</p>
              </div>
            </div>
          )}
          <h1 className={styles.pageTitle}>Resumen de Productos</h1>
          
          <div className={styles.dashboardGrid}>
            {/* Credit Card Widget */}
            <div className={styles.cardSection}>
              <div className={`${styles.creditCard} ${cardClass}`}>
                <div className={styles.cardDecoration}></div>
                
                <div className={styles.cardTop}>
                  <div className={styles.cardChip}></div>
                  <div className={styles.cardBrand}>VISA</div>
                </div>
                
                <div className={styles.cardMiddle}>
                  <div className={styles.cardBalanceLabel}>Saldo Disponible</div>
                  <div className={styles.cardBalance}>$ {balance}</div>
                </div>
                
                <div className={styles.cardBottom}>
                  <div className={styles.cardName}>{accountName}</div>
                  <div className={styles.cardLogos}>
                    <span className={styles.cardNumber}>**** 4882</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Section */}
            <div className={styles.actionsSection}>
              <div className={styles.actionsGrid}>
                {/* Functional */}
                <div className={`${styles.optionCard} ${styles.functionalOption} ${functionalClass}`} onClick={() => onStartTransfer('normal')}>
                  <div className={styles.optionHeader}>
                    <div className={styles.optionIconWrapper} style={{backgroundColor: 'rgba(255,255,255,0.2)'}}>
                      <Send size={24} color={functionalIconColor} />
                    </div>
                  </div>
                  <div>
                    <div className={styles.optionText}>Transferencia normal</div>
                    <div className={styles.optionSubtext}>Envía dinero a cuentas locales</div>
                  </div>
                </div>

                <div className={`${styles.optionCard} ${styles.functionalOption} ${functionalClass}`} onClick={() => onStartTransfer('internacional')}>
                  <div className={styles.optionHeader}>
                    <div className={styles.optionIconWrapper} style={{backgroundColor: 'rgba(255,255,255,0.2)'}}>
                      <SendHorizontal size={24} color={functionalIconColor} />
                    </div>
                  </div>
                  <div>
                    <div className={styles.optionText}>Transf. Internacional</div>
                    <div className={styles.optionSubtext}>Envia dinero al exterior</div>
                  </div>
                </div>

                {/* Non-Functional */}
                <div className={styles.optionCard} onClick={() => alert('Opción no disponible en este momento.')}>
                  <div className={styles.optionHeader}>
                    <div className={`${styles.optionIconWrapper} ${iconWrapperClass}`}>
                      <CreditCard size={24} />
                    </div>
                  </div>
                  <div>
                    <div className={styles.optionText} style={{color: '#1a1a1a'}}>Solicitar Productos</div>
                    <div className={styles.optionSubtext}>Tarjetas, créditos y más</div>
                  </div>
                </div>

                <div className={styles.optionCard} onClick={() => alert('Opción no disponible en este momento.')}>
                  <div className={styles.optionHeader}>
                    <div className={`${styles.optionIconWrapper} ${iconWrapperClass}`}>
                      <PieChart size={24} />
                    </div>
                  </div>
                  <div>
                    <div className={styles.optionText} style={{color: '#1a1a1a'}}>Activos Digitales</div>
                    <div className={styles.optionSubtext}>Inversiones y criptomonedas</div>
                  </div>
                </div>

                <div className={styles.optionCard} onClick={() => alert('Opción no disponible en este momento.')}>
                  <div className={styles.optionHeader}>
                    <div className={`${styles.optionIconWrapper} ${iconWrapperClass}`}>
                      <ShieldCheck size={24} />
                    </div>
                  </div>
                  <div>
                    <div className={styles.optionText} style={{color: '#1a1a1a'}}>Seguros</div>
                    <div className={styles.optionSubtext}>Protege tu patrimonio</div>
                  </div>
                </div>

                <div className={styles.optionCard} onClick={() => alert('Opción no disponible en este momento.')}>
                  <div className={styles.optionHeader}>
                    <div className={`${styles.optionIconWrapper} ${iconWrapperClass}`}>
                      <HelpCircle size={24} />
                    </div>
                  </div>
                  <div>
                    <div className={styles.optionText} style={{color: '#1a1a1a'}}>Atención al Cliente</div>
                    <div className={styles.optionSubtext}>PQRS y soporte técnico</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
