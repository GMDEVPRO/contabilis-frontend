import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav style={{
      padding: '15px 30px',
      borderBottom: '1px solid #ccc',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#f8f9fa'
    }}>
      {/* Logo / Nome do Sistema */}
      <div style={{ fontWeight: 'bold', fontSize: '20px', color: '#333' }}>
        Contabilis – Consultoria e Gestão Fiscal Online
      </div>

      {/* Links de navegação */}
      <div>
        <Link to="/" style={{ margin: '0 10px' }}>Home</Link>
        <Link to="/sobre" style={{ margin: '0 10px' }}>Sobre</Link>
        <Link to="/servicos" style={{ margin: '0 10px' }}>Serviços</Link>
        <Link to="/agendamento" style={{ margin: '0 10px' }}>Agendar</Link>
        <Link to="/login" style={{ margin: '0 10px' }}>Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;