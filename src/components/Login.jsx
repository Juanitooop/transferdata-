import React, { useState } from 'react';
import styles from './Login.module.css';
import { Lock } from 'lucide-react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'Admin123') {
      setError('');
      onLogin();
    } else {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <div className={`${styles.loginContainer} animate-fade-in`}>
      <div className={styles.logo}>
        transferdata
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputGroup}>
          <label htmlFor="username">Usuario</label>
          <input 
            type="text" 
            id="username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingrese su usuario"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="password">Contraseña</label>
          <input 
            type="password" 
            id="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese su contraseña"
          />
        </div>
        {error && <div className={styles.errorText}>{error}</div>}
        <button type="submit" className={styles.submitBtn}>
          <Lock size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
}
