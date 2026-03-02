import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const cards = [
  { to: '/agendamento', label: 'Agendar Serviço' },
  { to: '/pagamento',   label: 'Meus Pagamentos' },
  { to: '/servicos',    label: 'Meus Serviços'   },
];

const ClienteDashboard: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div style={{
      padding: '40px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
    }}>

      {/* Título com linha dourada */}
      <h1 style={{ fontSize: '32px', color: COLORS.azulEscuro, marginBottom: '8px' }}>
        Painel do Cliente
      </h1>
      <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '14px' }} />

      <p style={{ fontSize: '18px', color: COLORS.textoSecundario, marginTop: '0' }}>
        Aqui você pode acompanhar seus serviços, agendamentos e pagamentos.
      </p>

      {/* Cards */}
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
    </div>
  );
};

export default ClienteDashboard;