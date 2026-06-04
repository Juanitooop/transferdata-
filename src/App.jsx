import React, { useState } from 'react';
import Login from './components/Login';
import BankSelection from './components/BankSelection';
import BankSetupDashboard from './components/BankSetupDashboard';
import TransferDashboard from './components/TransferDashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedBank, setSelectedBank] = useState(null);
  
  // Dashboard & Transfer flow state
  const [inSetupOrDashboard, setInSetupOrDashboard] = useState(false);
  const [transferConfig, setTransferConfig] = useState(null);
  const [accountBlocked, setAccountBlocked] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleSelectBank = (bank) => {
    setSelectedBank(bank);
    setInSetupOrDashboard(true);
    setAccountBlocked(false);
  };

  const handleBackToSelection = () => {
    setSelectedBank(null);
    setInSetupOrDashboard(false);
    setTransferConfig(null);
    setAccountBlocked(false);
    setDashboardData(null);
  };

  const handleSetupComplete = (config, data) => {
    setTransferConfig(config);
    setDashboardData(data);
  };

  const handleStartTransfer = (type) => {
    setInSetupOrDashboard(false); 
  };

  const handleBackFromTransfer = (wasBlocked = false) => {
    setInSetupOrDashboard(true);
    if (wasBlocked) {
      setAccountBlocked(true);
    }
  };

  return (
    <div className="app-container">
      <main className="main-content">
        {!isAuthenticated && (
          <Login onLogin={handleLogin} />
        )}

        {isAuthenticated && !selectedBank && (
          <BankSelection onSelectBank={handleSelectBank} />
        )}

        {isAuthenticated && selectedBank && inSetupOrDashboard && (
          <BankSetupDashboard 
            bank={selectedBank} 
            isAccountBlocked={accountBlocked}
            errorMessage={transferConfig?.errorMessage}
            initialData={dashboardData}
            onBack={handleBackToSelection}
            onSetupComplete={handleSetupComplete}
            onStartTransfer={handleStartTransfer}
          />
        )}

        {isAuthenticated && selectedBank && transferConfig && !inSetupOrDashboard && (
          <TransferDashboard 
            bank={selectedBank} 
            config={transferConfig}
            onBack={handleBackFromTransfer} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
