import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoPrincipal: '#1A3C5E',
  textoSecundario: '#4A4A4A',
};

interface Agendamento {
  id: number;
  usuario: { nome: string; email: string };
  servico: { titulo: string; preco: number };
  data: string;
  status: string;
}

interface Pagamento {
  id: number;
  usuario: { nome: string };
  valor: number;
  status: string;
  formaPagamento: string;
  criadoEm: string;
}

const statusAgColor: Record<string, { bg: string; color: string }> = {
  PENDENTE:   { bg: '#FEF3C7', color: '#92400E' },
  CONFIRMADO: { bg: '#DCFCE7', color: '#166534' },
  CANCELADO:  { bg: '#FEE2E2', color: '#B91C1C' },
  CONCLUIDO:  { bg: '#E0E7FF', color: '#3730A3' },
};

const statusPagColor: Record<string, { bg: string; color: string }> = {
  PENDENTE:  { bg: '#FEF3C7', color: '#92400E' },
  APROVADO:  { bg: '#DCFCE7', color: '#166534' },
  RECUSADO:  { bg: '#FEE2E2', color: '#B91C1C' },
  ESTORNADO: { bg: '#E0E7FF', color: '#3730A3' },
};

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const buscar = async () => {
      try {
        const [resAg, resPag] = await Promise.all([
          api.get('/api/agendamentos'),
          api.get('/api/pagamentos'),
        ]);
        setAgendamentos(resAg.data);
        setPagamentos(resPag.data);
      } catch {
        console.error('Erro ao carregar dados.');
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

  // Estatísticas calculadas
  const totalAgendamentos = agendamentos.length;
  const totalClientes = new Set(agendamentos.map(a => a.usuario?.email)).size;
  const receitaTotal = pagamentos
    .filter(p => p.status === 'APROVADO')
    .reduce((acc, p) => acc + p.valor, 0);

  const stats = [
    { label: 'Clientes', valor: totalClientes, icon: '👥' },
    { label: 'Agendamentos', valor: totalAgendamentos, icon: '📅' },
    { label: 'Receita Total', valor: `R$ ${receitaTotal.toFixed(2)}`, icon: '💰' },
  ];

  const redesSociais = [
    {
      nome: 'WhatsApp',
      icon: '💬',
      cor: '#25D366',
      link: 'https://web.whatsapp.com',
      desc: 'Ver mensagens',
    },
    {
      nome: 'Instagram',
      icon: '📸',
      cor: '#E1306C',
      link: 'https://instagram.com/direct/inbox',
      desc: 'Ver direct',
    },
    {
      nome: 'Facebook',
      icon: '👍',
      cor: '#1877F2',
      link: 'https://facebook.com/messages',
      desc: 'Ver mensagens',
    },
    {
      nome: 'Email',
      icon: '✉️',
      cor: '#1A3C5E',
      link: 'https://mail.google.com',
      desc: 'Ver emails',
    },
  ];

  const navCards = [
    { to: '/servicos',    label: '🛠️ Gerenciar Serviços' },
    { to: '/agendamento', label: '📅 Ver Agendamentos' },
    { to: '/pagamento',   label: '💳 Gerenciar Pagamentos' },
  ];

  return (
    <div style={{
      padding: '40px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
    }}>

      {/* ── CABEÇALHO ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '32px', color: COLORS.textoPrincipal, marginBottom: '8px' }}>
            Painel Administrativo
          </h1>
          <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '10px' }} />
          <p style={{ fontSize: '16px', color: COLORS.textoSecundario, margin: 0 }}>
            Gerencie clientes, serviços, agendamentos e pagamentos.
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 20px', background: 'transparent',
            border: `2px solid ${COLORS.azulEscuro}`, borderRadius: '8px',
            color: COLORS.azulEscuro, fontWeight: 'bold', fontSize: '14px', cursor: 'pointer',
          }}
        >
          Sair
        </button>
      </div>

      {/* ── ESTATÍSTICAS ── */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
        {stats.map(s => (
          <div key={s.label} style={{
            flex: '1 1 160px',
            backgroundColor: '#fff',
            borderRadius: '12px',
            borderTop: `4px solid ${COLORS.dourado}`,
            padding: '24px 20px',
            boxShadow: '0 2px 8px rgba(26,60,94,0.08)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{s.icon}</div>
            <div style={{ fontSize: '26px', fontWeight: 'bold', color: COLORS.azulEscuro }}>{s.valor}</div>
            <div style={{ fontSize: '13px', color: COLORS.textoSecundario, marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── REDES SOCIAIS ── */}
      <h2 style={{ fontSize: '20px', color: COLORS.azulEscuro, marginBottom: '8px' }}>
        Mensagens & Redes Sociais
      </h2>
      <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '20px' }} />
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
        {redesSociais.map(r => (
          <a
            key={r.nome}
            href={r.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: '1 1 140px',
              backgroundColor: '#fff',
              borderRadius: '12px',
              borderTop: `4px solid ${r.cor}`,
              padding: '20px 16px',
              boxShadow: '0 2px 8px rgba(26,60,94,0.08)',
              textAlign: 'center',
              textDecoration: 'none',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              display: 'block',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 20px rgba(26,60,94,0.15)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(26,60,94,0.08)';
            }}
          >
            <div style={{ fontSize: '30px', marginBottom: '8px' }}>{r.icon}</div>
            <div style={{ fontWeight: 'bold', color: COLORS.azulEscuro, fontSize: '14px', marginBottom: '4px' }}>{r.nome}</div>
            <div style={{ fontSize: '12px', color: r.cor, fontWeight: 'bold' }}>{r.desc} →</div>
          </a>
        ))}
      </div>

      {/* ── CARDS DE NAVEGAÇÃO ── */}
      <h2 style={{ fontSize: '20px', color: COLORS.azulEscuro, marginBottom: '8px' }}>
        Ações Rápidas
      </h2>
      <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '20px' }} />
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
        {navCards.map(item => (
          <Link
            key={item.to}
            to={item.to}
            style={{
              padding: '20px 28px',
              backgroundColor: '#fff',
              border: '1px solid #e0e0e0',
              borderTop: `3px solid ${COLORS.dourado}`,
              borderRadius: '10px',
              textDecoration: 'none',
              color: COLORS.textoPrincipal,
              fontWeight: 'bold',
              fontSize: '15px',
              boxShadow: '0 2px 8px rgba(26,60,94,0.08)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = COLORS.azulEscuro;
              (e.currentTarget as HTMLElement).style.color = COLORS.offWhite;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#fff';
              (e.currentTarget as HTMLElement).style.color = COLORS.textoPrincipal;
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* ── AGENDAMENTOS RECENTES ── */}
      <h2 style={{ fontSize: '20px', color: COLORS.azulEscuro, marginBottom: '8px' }}>
        Agendamentos Recentes
      </h2>
      <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '20px' }} />

      {loading ? (
        <p style={{ color: COLORS.textoSecundario }}>Carregando...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
          {agendamentos.slice(0, 5).map(ag => {
            const estilo = statusAgColor[ag.status] || statusAgColor.PENDENTE;
            return (
              <div key={ag.id} style={{
                backgroundColor: '#fff', borderRadius: '10px',
                padding: '16px 20px', boxShadow: '0 2px 8px rgba(26,60,94,0.08)',
                borderLeft: `4px solid ${COLORS.dourado}`,
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', flexWrap: 'wrap', gap: '10px',
              }}>
                <div>
                  <p style={{ fontWeight: 'bold', color: COLORS.azulEscuro, margin: '0 0 3px 0', fontSize: '15px' }}>
                    {ag.usuario?.nome || '—'}
                  </p>
                  <p style={{ color: COLORS.textoSecundario, fontSize: '13px', margin: '0 0 5px 0' }}>
                    {ag.servico?.titulo} · 📅 {new Date(ag.data).toLocaleDateString('pt-BR')}
                  </p>
                  <span style={{ display: 'inline-block', padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold', backgroundColor: estilo.bg, color: estilo.color }}>
                    {ag.status}
                  </span>
                </div>
                <p style={{ fontWeight: 'bold', color: COLORS.dourado, fontSize: '16px', margin: 0 }}>
                  R$ {ag.servico?.preco?.toFixed(2) || '—'}
                </p>
              </div>
            );
          })}
          {agendamentos.length === 0 && (
            <p style={{ color: COLORS.textoSecundario, fontSize: '14px' }}>Nenhum agendamento encontrado.</p>
          )}
        </div>
      )}

      {/* ── PAGAMENTOS RECENTES ── */}
      <h2 style={{ fontSize: '20px', color: COLORS.azulEscuro, marginBottom: '8px' }}>
        Pagamentos Recentes
      </h2>
      <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '20px' }} />

      {loading ? (
        <p style={{ color: COLORS.textoSecundario }}>Carregando...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {pagamentos.slice(0, 5).map(pag => {
            const estilo = statusPagColor[pag.status] || statusPagColor.PENDENTE;
            return (
              <div key={pag.id} style={{
                backgroundColor: '#fff', borderRadius: '10px',
                padding: '16px 20px', boxShadow: '0 2px 8px rgba(26,60,94,0.08)',
                borderLeft: `4px solid ${COLORS.dourado}`,
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', flexWrap: 'wrap', gap: '10px',
              }}>
                <div>
                  <p style={{ fontWeight: 'bold', color: COLORS.azulEscuro, margin: '0 0 3px 0', fontSize: '15px' }}>
                    {pag.usuario?.nome || '—'}
                  </p>
                  <p style={{ color: COLORS.textoSecundario, fontSize: '13px', margin: '0 0 5px 0' }}>
                    {pag.formaPagamento?.replace('_', ' ')} · {new Date(pag.criadoEm).toLocaleDateString('pt-BR')}
                  </p>
                  <span style={{ display: 'inline-block', padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold', backgroundColor: estilo.bg, color: estilo.color }}>
                    {pag.status}
                  </span>
                </div>
                <p style={{ fontWeight: 'bold', color: COLORS.dourado, fontSize: '16px', margin: 0 }}>
                  R$ {pag.valor?.toFixed(2) || '—'}
                </p>
              </div>
            );
          })}
          {pagamentos.length === 0 && (
            <p style={{ color: COLORS.textoSecundario, fontSize: '14px' }}>Nenhum pagamento encontrado.</p>
          )}
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;