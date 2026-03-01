import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simulação simples de login
    if (email === 'admin@contabilis.com' && senha === 'admin123') {
      navigate('/admin'); // Redireciona para dashboard do admin
    } else {
      navigate('/cliente'); // Redireciona para dashboard do cliente
    }
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', maxWidth: '400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', color: '#333', textAlign: 'center' }}>Login</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', marginTop: '20px' }}>
        <label style={{ marginTop: '10px' }}>Email:</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: '8px' }} />

        <label style={{ marginTop: '10px' }}>Senha:</label>
        <input type="password" value={senha} onChange={e => setSenha(e.target.value)} required style={{ padding: '8px' }} />

        <button type="submit" style={{ marginTop: '20px', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;