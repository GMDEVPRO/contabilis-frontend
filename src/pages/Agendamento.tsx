import React, { useState, useEffect } from 'react';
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
  color: '#1A3C5E',
  backgroundColor: '#FFFFFF',
  outline: 'none',
  transition: 'border 0.2s ease',
  width: '100%',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  marginTop: '18px',
  marginBottom: '6px',
  fontWeight: 'bold',
  fontSize: '14px',
  color: '#1A3C5E',
};

interface Servico {
  id: number;
  titulo: string;
  descricao: string;
  preco: number;
  ativo: boolean;
}

const Agendamento: React.FC = () => {
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [servicoId, setServicoId] = useState('');
  const [data, setData] = useState('');
  const [btnHovered, setBtnHovered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingServicos, setLoadingServicos] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  // Busca serviços ativos do backend ao carregar a página
  useEffect(() => {
    const buscarServicos = async () => {
      try {
        const response = await api.get('/api/servicos');
        const ativos = response.data.filter((s: Servico) => s.ativo);
        setServicos(ativos);
      } catch {
        setErro('Erro ao carregar serviços. Tente recarregar a página.');
      } finally {
        setLoadingServicos(false);
      }
    };
    buscarServicos();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setSucesso('');

    if (!servicoId || !data) {
      setErro('Selecione um serviço e uma data.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/api/agendamentos', {
        servicoId: Number(servicoId),
        data: data, // formato: "2025-06-15"
      });
      setSucesso('Agendamento realizado com sucesso! Entraremos em contato em breve.');
      setServicoId('');
      setData('');
    } catch (e: any) {
      if (e.response?.status === 401 || e.response?.status === 403) {
        setErro('Você precisa estar logado para agendar.');
      } else {
        setErro(e.response?.data?.message || 'Erro ao realizar agendamento. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Serviço selecionado para mostrar preço
  const servicoSelecionado = servicos.find(s => s.id === Number(servicoId));

  return (
    <div style={{
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}>

      {/* Título */}
      <h1 style={{ fontSize: '32px', color: COLORS.azulEscuro, marginBottom: '8px', textAlign: 'center' }}>
        Agende seu Serviço
      </h1>
      <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '14px' }} />
      <p style={{ fontSize: '17px', color: COLORS.textoSecundario, marginTop: '0', textAlign: 'center', maxWidth: '500px' }}>
        Selecione o serviço e a data desejada para sua consultoria.
      </p>

      {/* Card */}
      <div style={{
        marginTop: '30px',
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        borderTop: `4px solid ${COLORS.dourado}`,
        padding: '40px 48px',
        maxWidth: '600px',
        width: '100%',
        boxShadow: '0 4px 16px rgba(26,60,94,0.10)',
        boxSizing: 'border-box' as const,
      }}>

        {/* Erro */}
        {erro && (
          <div style={{
            backgroundColor: '#FEE2E2', border: '1px solid #FCA5A5',
            borderRadius: '6px', padding: '12px 16px', marginBottom: '20px',
            fontSize: '14px', color: '#B91C1C',
          }}>
            ⚠️ {erro}{' '}
            {erro.includes('logado') && (
              <a href="/login" style={{ color: '#B91C1C', fontWeight: 'bold' }}>Ir para login →</a>
            )}
          </div>
        )}

        {/* Sucesso */}
        {sucesso && (
          <div style={{
            backgroundColor: '#DCFCE7', border: '1px solid #86EFAC',
            borderRadius: '6px', padding: '12px 16px', marginBottom: '20px',
            fontSize: '14px', color: '#166534',
          }}>
            ✅ {sucesso}
          </div>
        )}

        {/* Serviço */}
        <label style={labelStyle}>Serviço</label>
        {loadingServicos ? (
          <p style={{ color: COLORS.textoSecundario, fontSize: '14px' }}>Carregando serviços...</p>
        ) : (
          <select
            value={servicoId}
            onChange={e => setServicoId(e.target.value)}
            style={inputStyle}
          >
            <option value="">Selecione um serviço</option>
            {servicos.map(s => (
              <option key={s.id} value={s.id}>
                {s.titulo}
              </option>
            ))}
          </select>
        )}

        {/* Mostra preço do serviço selecionado */}
        {servicoSelecionado && (
          <div style={{
            marginTop: '10px',
            padding: '12px 16px',
            backgroundColor: COLORS.offWhite,
            borderRadius: '6px',
            borderLeft: `3px solid ${COLORS.dourado}`,
          }}>
            <p style={{ margin: 0, fontSize: '13px', color: COLORS.textoSecundario }}>
              {servicoSelecionado.descricao}
            </p>
            <p style={{ margin: '6px 0 0 0', fontSize: '15px', fontWeight: 'bold', color: COLORS.azulEscuro }}>
              R$ {servicoSelecionado.preco.toFixed(2)}
            </p>
          </div>
        )}

        {/* Data */}
        <label style={labelStyle}>Data desejada</label>
        <input
          type="date"
          value={data}
          onChange={e => setData(e.target.value)}
          min={new Date().toISOString().split('T')[0]} // não permite datas passadas
          style={inputStyle}
        />

        {/* Botão */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          style={{
            marginTop: '32px',
            padding: '14px',
            width: '100%',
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
          {loading ? 'Enviando...' : 'Agendar Consultoria'}
        </button>

        {/* Info login */}
        <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: COLORS.textoSecundario }}>
          Você precisa estar{' '}
          <a href="/login" style={{ color: COLORS.dourado, fontWeight: 'bold', textDecoration: 'none' }}>
            logado
          </a>{' '}
          para agendar.
        </p>

      </div>
    </div>
  );
};

export default Agendamento;