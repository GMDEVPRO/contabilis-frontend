import React from 'react';

interface CardServicoProps {
  title: string;
  description: string;
}

const CardServico: React.FC<CardServicoProps> = ({ title, description }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '10px',
      padding: '20px',
      width: '250px',
      boxShadow: '2px 2px 10px rgba(0,0,0,0.1)',
      backgroundColor: '#fff'
    }}>
      <h3 style={{ color: '#333' }}>{title}</h3>
      <p style={{ color: '#555' }}>{description}</p>
    </div>
  );
}

export default CardServico;