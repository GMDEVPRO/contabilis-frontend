import React from 'react';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
};

const Footer: React.FC = () => {
  return (
    <footer style={{
      backgroundColor: COLORS.azulEscuro,
      borderTop: `3px solid ${COLORS.dourado}`,
      padding: '20px 40px',
      textAlign: 'center',
    }}>
      <p style={{ color: COLORS.offWhite, fontSize: '13px', margin: '0 0 4px 0' }}>
        © {new Date().getFullYear()} Contabilis – Consultoria & Gestão Fiscal Online
      </p>
      <p style={{ color: COLORS.dourado, fontSize: '12px', margin: '0' }}>
        Todos os direitos reservados
      </p>
    </footer>
  );
};

export default Footer;