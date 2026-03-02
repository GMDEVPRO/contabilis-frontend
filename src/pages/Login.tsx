import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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
  const [btnHovered, setBtnHovered] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@contabilis.com' && senha === 'admin123') {
      navigate('/admin');
    } else {
      navigate('/cliente');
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
              style={inputStyle}
            />

            <button
              type="submit"
              onClick={handleSubmit}
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              style={{
                marginTop: '28px',
                padding: '12px',
                backgroundColor: btnHovered ? COLORS.offWhite : COLORS.dourado,
                color: COLORS.azulEscuro,
                border: `2px solid ${COLORS.dourado}`,
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                transition: 'all 0.2s ease',
              }}
            >
              Entrar
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Login;