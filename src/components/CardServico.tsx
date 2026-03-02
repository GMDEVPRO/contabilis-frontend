import React, { useState } from 'react';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

interface CardServicoProps {
  title: string;
  description: string;
}

const CardServico: React.FC<CardServicoProps> = ({ title, description }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: '1px solid #e0e0e0',
        borderTop: `4px solid ${COLORS.dourado}`,
        borderRadius: '10px',
        padding: '24px 20px',
        width: '250px',
        boxShadow: hovered
          ? '0 8px 24px rgba(26,60,94,0.18)'
          : '0 2px 8px rgba(26,60,94,0.08)',
        backgroundColor: hovered ? COLORS.azulEscuro : '#FFFFFF',
        transition: 'all 0.25s ease',
        cursor: 'default',
      }}
    >
      {/* Linha dourada decorativa */}
      <div style={{
        width: '36px',
        height: '3px',
        backgroundColor: COLORS.dourado,
        marginBottom: '14px',
        borderRadius: '2px',
      }} />

      <h3 style={{
        color: hovered ? COLORS.offWhite : COLORS.azulEscuro,
        fontSize: '17px',
        marginBottom: '10px',
        marginTop: '0',
        transition: 'color 0.25s ease',
      }}>
        {title}
      </h3>

      <p style={{
        color: hovered ? '#CBD5E0' : COLORS.textoSecundario,
        fontSize: '14px',
        lineHeight: '1.6',
        margin: '0',
        transition: 'color 0.25s ease',
      }}>
        {description}
      </p>
    </div>
  );
};

export default CardServico;