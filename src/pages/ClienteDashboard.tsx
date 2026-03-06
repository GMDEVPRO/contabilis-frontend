import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const cards = [
  { to: '/agendamento', label: '📅 Agendar Serviço' },
  { to: '/servicos',    label: '📋 Nossos Serviços' },
];

interface Agendamento {
  id: number;
  servico: { titulo: string; preco: number };
  data: string;
  status: 'PENDENTE' | 'CONFIRMADO' | 'CANCELADO' | 'CONCLUIDO';
}

const statusStyle: Record<string, { bg: string; color: string }> = {
  PENDENTE:   { bg: '#FEF3C7', color: '#92400E' },
  CONFIRMADO: { bg: '#DCFCE7', color: '#166534' },
  CANCELADO:  { bg: '#FEE2E2', color: '#B91C1C' },
  CONCLUIDO:  { bg: '#E0E7FF', color: '#3730A3' },
};

const ClienteDashboard: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

  useEffect(() => {
    const buscar = async () => {
      try {
        const response = await api.get('/api/agendamentos/meus');
        setAgendamentos(response.data);
      } catch {
        setErro('Erro ao carregar agendamentos.');
      } finally {
        setLoading(false);
      }
    };
    buscar();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    navigate('/login');
  };

  return (
    <div style={{
      padding: '40px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
    }}>

      {/* Cabeçalho */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '32px', color: COLORS.azulEscuro, marginBottom: '8px' }}>
            Olá, {usuario.nome || 'Cliente'}! 👋
          </h1>
          <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '14px' }} />
          <p style={{ fontSize: '16px', color: COLORS.textoSecundario, marginTop: '0' }}>
            Acompanhe seus agendamentos e pagamentos.
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 20px',
            backgroundColor: 'transparent',
            border: `2px solid ${COLORS.azulEscuro}`,
            borderRadius: '8px',
            color: COLORS.azulEscuro,
            fontWeight: 'bold',
            fontSize: '14px',
            cursor: 'pointer',
          }}
        >
          Sair
        </button>
      </div>

      {/* Cards de ação */}
      <div style={{ marginTop: '30px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {cards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            onMouseEnter={() => setHovered(card.to)}
            onMouseLeave={() => setHovered(null)}
            style={{
              padding: '24px 28px',
              backgroundColor: hovered === card.to ? COLORS.azulEscuro : '#FFFFFF',
              border: '1px solid #e0e0e0',
              borderTop: `4px solid ${COLORS.dourado}`,
              borderRadius: '10px',
              textDecoration: 'none',
              color: hovered === card.to ? COLORS.offWhite : COLORS.azulEscuro,
              fontWeight: 'bold',
              fontSize: '15px',
              boxShadow: hovered === card.to
                ? '0 8px 24px rgba(26,60,94,0.18)'
                : '0 2px 8px rgba(26,60,94,0.08)',
              transition: 'all 0.25s ease',
            }}
          >
            {card.label}
          </Link>
        ))}
      </div>

      {/* Meus Agendamentos */}
      <div style={{ marginTop: '48px' }}>
        <h2 style={{ fontSize: '22px', color: COLORS.azulEscuro, marginBottom: '8px' }}>
          Meus Agendamentos
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '24px' }} />

        {loading && (
          <p style={{ color: COLORS.textoSecundario }}>Carregando...</p>
        )}

        {erro && (
          <div style={{
            backgroundColor: '#FEE2E2', border: '1px solid #FCA5A5',
            borderRadius: '6px', padding: '12px 16px', fontSize: '14px', color: '#B91C1C',
          }}>
            ⚠️ {erro}
          </div>
        )}

        {!loading && agendamentos.length === 0 && !erro && (
          <div style={{
            backgroundColor: '#fff', borderRadius: '10px', padding: '32px',
            textAlign: 'center', boxShadow: '0 2px 8px rgba(26,60,94,0.08)',
          }}>
            <p style={{ color: COLORS.textoSecundario, fontSize: '15px', marginBottom: '16px' }}>
              Você ainda não tem agendamentos.
            </p>
            <Link to="/agendamento" style={{
              padding: '10px 24px', backgroundColor: COLORS.dourado,
              color: COLORS.azulEscuro, borderRadius: '8px', textDecoration: 'none',
              fontWeight: 'bold', fontSize: '14px',
            }}>
              Agendar agora
            </Link>
          </div>
        )}

        {/* Lista de agendamentos */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {agendamentos.map((ag) => {
            const estilo = statusStyle[ag.status] || statusStyle.PENDENTE;
            return (
              <div key={ag.id} style={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                padding: '20px 24px',
                boxShadow: '0 2px 8px rgba(26,60,94,0.08)',
                borderLeft: `4px solid ${COLORS.dourado}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}>
                {/* Info */}
                <div>
                  <p style={{ fontWeight: 'bold', color: COLORS.azulEscuro, fontSize: '16px', margin: '0 0 4px 0' }}>
                    {ag.servico.titulo}
                  </p>
                  <p style={{ color: COLORS.textoSecundario, fontSize: '13px', margin: '0 0 6px 0' }}>
                    📅 {new Date(ag.data).toLocaleDateString('pt-BR')}
                  </p>
                  <span style={{
                    display: 'inline-block', padding: '3px 10px', borderRadius: '20px',
                    fontSize: '12px', fontWeight: 'bold',
                    backgroundColor: estilo.bg, color: estilo.color,
                  }}>
                    {ag.status}
                  </span>
                </div>

                {/* Valor + Botão */}
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 'bold', color: COLORS.dourado, fontSize: '18px', margin: '0 0 8px 0' }}>
                    R$ {ag.servico.preco.toFixed(2)}
                  </p>
                  {ag.status === 'CONFIRMADO' && (
                    <button
                      onClick={() => navigate('/pagamento', { state: { agendamentoId: ag.id } })}
                      style={{
                        padding: '8px 20px',
                        backgroundColor: COLORS.dourado,
                        color: COLORS.azulEscuro,
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        fontSize: '14px',
                        cursor: 'pointer',
                      }}
                    >
                      💳 Pagar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default ClienteDashboard;