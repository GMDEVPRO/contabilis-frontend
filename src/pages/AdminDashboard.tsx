
import React from 'react';
import { Link } from 'react-router-dom';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoPrincipal: '#1A3C5E',
  textoSecundario: '#4A4A4A',
};

const AdminDashboard: React.FC = () => {
  return (
    <div style={{
      padding: '40px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
    }}>

      {/* Título com linha dourada decorativa */}
      <h1 style={{ fontSize: '32px', color: COLORS.textoPrincipal, marginBottom: '8px' }}>
        Painel Administrativo
      </h1>
      <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '14px' }} />

      <p style={{ fontSize: '18px', color: COLORS.textoSecundario, marginTop: '0' }}>
        Aqui você pode gerenciar clientes, serviços, agendamentos e pagamentos.
      </p>

      {/* Cards */}
      <div style={{ marginTop: '30px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {[
          { to: '/servicos', label: 'Gerenciar Serviços' },
          { to: '/agendamento', label: 'Ver Agendamentos' },
          { to: '/pagamento', label: 'Gerenciar Pagamentos' },
        ].map((item) => (
          <Link
            key={item.to}
            to={item.to}
            style={{
              padding: '20px 28px',
              backgroundColor: '#FFFFFF',
              border: `1px solid #e0e0e0`,
              borderTop: `3px solid ${COLORS.dourado}`,  /* borda dourada no topo */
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
              (e.currentTarget as HTMLElement).style.borderTopColor = COLORS.dourado;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#FFFFFF';
              (e.currentTarget as HTMLElement).style.color = COLORS.textoPrincipal;
              (e.currentTarget as HTMLElement).style.borderTopColor = COLORS.dourado;
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;