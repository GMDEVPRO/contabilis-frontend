import React from 'react';
import { Link } from 'react-router-dom';

const ClienteDashboard: React.FC = () => {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '32px', color: '#333' }}>Painel do Cliente</h1>
      <p style={{ fontSize: '18px', color: '#555', marginTop: '10px' }}>
        Aqui você pode acompanhar seus serviços, agendamentos e pagamentos.
      </p>

      <div style={{ marginTop: '30px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <Link to="/agendamento" style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textDecoration: 'none', color: '#333' }}>
          Agendar Serviço
        </Link>
        <Link to="/pagamento" style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textDecoration: 'none', color: '#333' }}>
          Meus Pagamentos
        </Link>
        <Link to="/servicos" style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textDecoration: 'none', color: '#333' }}>
          Meus Serviços
        </Link>
      </div>
    </div>
  );
}

export default ClienteDashboard;