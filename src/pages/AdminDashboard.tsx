import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '32px', color: '#333' }}>Painel Administrativo</h1>
      <p style={{ fontSize: '18px', color: '#555', marginTop: '10px' }}>
        Aqui você pode gerenciar clientes, serviços, agendamentos e pagamentos.
      </p>

      <div style={{ marginTop: '30px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <Link to="/servicos" style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textDecoration: 'none', color: '#333' }}>
          Gerenciar Serviços
        </Link>
        <Link to="/agendamento" style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textDecoration: 'none', color: '#333' }}>
          Ver Agendamentos
        </Link>
        <Link to="/pagamento" style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '10px', textDecoration: 'none', color: '#333' }}>
          Gerenciar Pagamentos
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;