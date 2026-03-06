import React, { useState } from 'react';
import api from '../services/api';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const Cadastro: React.FC = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const handleCadastro = async () => {
    setErro('');
    setSucesso('');

    if (!nome || !email || !senha || !confirmar) {
      setErro('Preencha todos os campos.');
      return;
    }
    if (senha !== confirmar) {
      setErro('As senhas não coincidem.');
      return;
    }
    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
       const response = await api.post('/api/auth/cadastrar', { nome, email, senha });
      const data = response.data;

      // Salva token e dados
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify({
        nome: data.nome,
        email: data.email,
        role: data.role,
      }));

      setSucesso('Cadastro realizado! Redirecionando...');
      setTimeout(() => { window.location.href = '/'; }, 1500);
    } catch (e: any) {
      setErro(e.response?.data?.message || 'Erro ao cadastrar. Tente novamente.');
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
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        borderTop: `4px solid ${COLORS.dourado}`,
        padding: '40px 36px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 4px 24px rgba(26,60,94,0.12)',
      }}>

        {/* Título */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', color: COLORS.azulEscuro, margin: '0 0 6px 0' }}>
            <span style={{ color: COLORS.dourado }}>Conta</span>bilis
          </h1>
          <div style={{ width: '40px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 12px auto' }} />
          <p style={{ color: COLORS.textoSecundario, fontSize: '14px', margin: 0 }}>
            Crie sua conta gratuitamente
          </p>
        </div>

        {/* Erro */}
        {erro && (
          <div style={{
            backgroundColor: '#FEE2E2',
            border: '1px solid #FCA5A5',
            borderRadius: '6px',
            padding: '10px 14px',
            marginBottom: '20px',
            fontSize: '14px',
            color: '#B91C1C',
          }}>
            {erro}
          </div>
        )}

        {/* Sucesso */}
        {sucesso && (
          <div style={{
            backgroundColor: '#DCFCE7',
            border: '1px solid #86EFAC',
            borderRadius: '6px',
            padding: '10px 14px',
            marginBottom: '20px',
            fontSize: '14px',
            color: '#166534',
          }}>
            {sucesso}
          </div>
        )}

        {/* Campos */}
        {[
          { label: 'Nome completo', value: nome, set: setNome, type: 'text', placeholder: 'Seu nome' },
          { label: 'Email', value: email, set: setEmail, type: 'email', placeholder: 'seu@email.com' },
          { label: 'Senha', value: senha, set: setSenha, type: 'password', placeholder: '••••••••' },
          { label: 'Confirmar senha', value: confirmar, set: setConfirmar, type: 'password', placeholder: '••••••••' },
        ].map((campo) => (
          <div key={campo.label}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: COLORS.azulEscuro }}>
              {campo.label}
            </label>
            <input
              type={campo.type}
              value={campo.value}
              onChange={e => campo.set(e.target.value)}
              placeholder={campo.placeholder}
              style={{
                display: 'block',
                width: '100%',
                marginTop: '6px',
                marginBottom: '18px',
                padding: '10px 12px',
                borderRadius: '6px',
                border: '1px solid #D0D7DE',
                fontSize: '15px',
                color: COLORS.azulEscuro,
                boxSizing: 'border-box' as const,
                outline: 'none',
              }}
            />
          </div>
        ))}

        {/* Botão */}
        <button
          onClick={handleCadastro}
          disabled={loading}
          style={{
            width: '100%',
            padding: '13px',
            backgroundColor: loading ? '#e0c97a' : COLORS.dourado,
            color: COLORS.azulEscuro,
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '8px',
            transition: 'opacity 0.2s',
          }}
        >
          {loading ? 'Cadastrando...' : 'Criar conta'}
        </button>

        {/* Link login */}
        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: COLORS.textoSecundario }}>
          Já tem conta?{' '}
          <a href="/login" style={{ color: COLORS.dourado, fontWeight: 'bold', textDecoration: 'none' }}>
            Fazer login
          </a>
        </p>

      </div>
    </div>
  );
};

export default Cadastro;