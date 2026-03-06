import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const inputStyle: React.CSSProperties = {
  padding: '10px 12px',
  borderRadius: '6px',
  border: '1px solid #D0D7DE',
  fontSize: '15px',
  color: COLORS.azulEscuro,
  backgroundColor: '#FFFFFF',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  marginTop: '18px',
  marginBottom: '6px',
  fontWeight: 'bold',
  fontSize: '14px',
  color: COLORS.azulEscuro,
};

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');

    if (!email || !senha) {
      setErro('Preencha email e senha.');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/api/auth/login', { email, senha });

      // Salva token e dados do usuário
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify({
        nome: data.nome,
        email: data.email,
        role: data.role,
      }));

      // Redireciona conforme o perfil
      if (data.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/cliente');
      }
    } catch {
      setErro('Email ou senha inválidos. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}>

      {/* Conteúdo central */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
      }}>

        {/* Logo / Nome */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ color: COLORS.azulEscuro, fontSize: '22px', margin: '0 0 6px 0' }}>Contabilis</h2>
          <div style={{ width: '40px', height: '2px', backgroundColor: COLORS.dourado, margin: '0 auto 6px auto' }} />
          <span style={{ fontSize: '11px', color: COLORS.dourado, letterSpacing: '1px' }}>
            CONSULTORIA & GESTÃO FISCAL
          </span>
        </div>

        {/* Card do formulário */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '12px',
          borderTop: `4px solid ${COLORS.dourado}`,
          padding: '36px 32px',
          width: '100%',
          maxWidth: '400px',
          boxShadow: '0 4px 20px rgba(26,60,94,0.12)',
        }}>
          <h1 style={{ fontSize: '26px', color: COLORS.azulEscuro, textAlign: 'center', margin: '0 0 6px 0' }}>
            Acesse sua conta
          </h1>
          <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 24px auto' }} />

          {/* Mensagem de erro */}
          {erro && (
            <div style={{
              backgroundColor: '#FEE2E2',
              border: '1px solid #FCA5A5',
              borderRadius: '6px',
              padding: '10px 14px',
              marginBottom: '16px',
              fontSize: '14px',
              color: '#B91C1C',
              textAlign: 'center',
            }}>
              ⚠️ {erro}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="seu@email.com"
              style={inputStyle}
            />

            <label style={labelStyle}>Senha</label>
            <input
              type="password"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              required
              placeholder="••••••••"
              onKeyDown={e => e.key === 'Enter' && handleSubmit(e as any)}
              style={inputStyle}
            />

            <button
              type="submit"
              onClick={handleSubmit}
              disabled={loading}
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              style={{
                marginTop: '28px',
                padding: '12px',
                backgroundColor: loading ? '#e0c97a' : btnHovered ? COLORS.offWhite : COLORS.dourado,
                color: COLORS.azulEscuro,
                border: `2px solid ${COLORS.dourado}`,
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                transition: 'all 0.2s ease',
              }}
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </div>

          {/* Link para cadastro */}
          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: COLORS.textoSecundario }}>
            Não tem conta?{' '}
            <a href="/cadastro" style={{ color: COLORS.dourado, fontWeight: 'bold', textDecoration: 'none' }}>
              Cadastre-se
            </a>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Login;