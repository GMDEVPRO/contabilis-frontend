import React, { useState } from 'react';

const Agendamento: React.FC = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [servico, setServico] = useState('');
  const [data, setData] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Agendamento confirmado!\nNome: ${nome}\nEmail: ${email}\nServiço: ${servico}\nData: ${data}`);
    // Aqui você irá conectar com o backend futuramente
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '32px', color: '#333' }}>Agende seu Serviço</h1>
      <p style={{ fontSize: '18px', marginTop: '10px', color: '#555' }}>
        Preencha os dados abaixo para agendar uma consultoria com a Contabilis.
      </p>

      <form onSubmit={handleSubmit} style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', maxWidth: '400px' }}>
        <label style={{ marginTop: '10px' }}>Nome:</label>
        <input type="text" value={nome} onChange={e => setNome(e.target.value)} required style={{ padding: '8px' }} />

        <label style={{ marginTop: '10px' }}>Email:</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: '8px' }} />

        <label style={{ marginTop: '10px' }}>Serviço:</label>
        <select value={servico} onChange={e => setServico(e.target.value)} required style={{ padding: '8px' }}>
          <option value="">Selecione o serviço</option>
          <option value="Fechamento Fiscal">Fechamento Fiscal</option>
          <option value="Impostos">Impostos</option>
          <option value="Relatórios">Relatórios</option>
          <option value="Consultoria Online">Consultoria Online</option>
        </select>

        <label style={{ marginTop: '10px' }}>Data desejada:</label>
        <input type="date" value={data} onChange={e => setData(e.target.value)} required style={{ padding: '8px' }} />

        <button type="submit" style={{ marginTop: '20px', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Agendar
        </button>
      </form>
    </div>
  );
}

export default Agendamento;