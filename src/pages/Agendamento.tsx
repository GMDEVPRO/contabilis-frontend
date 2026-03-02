import React, { useState } from 'react';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const inputStyle: React.CSSProperties = {
  padding: '10px 12px',
  borderRadius: '6px',
  border: '1px solid #D0D7DE',
  fontSize: '15px',
  color: COLORS.azulEscuro,
  backgroundColor: '#FFFFFF',
  outline: 'none',
  transition: 'border 0.2s ease',
  width: '100%',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  marginTop: '18px',
  marginBottom: '6px',
  fontWeight: 'bold',
  fontSize: '14px',
  color: COLORS.azulEscuro,
};

const Agendamento: React.FC = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [servico, setServico] = useState('');
  const [data, setData] = useState('');
  const [btnHovered, setBtnHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Agendamento confirmado!\nNome: ${nome}\nEmail: ${email}\nServiço: ${servico}\nData: ${data}`);
  };

  return (
    <div style={{
      padding: '40px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    }}>

      {/* Título */}
      <h1 style={{ fontSize: '32px', color: COLORS.azulEscuro, marginBottom: '8px', textAlign: 'center' }}>
        Agende seu Serviço
      </h1>
      <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '14px' }} />
      <p style={{ fontSize: '17px', color: COLORS.textoSecundario, marginTop: '0', textAlign: 'center' }}>
        Preencha os dados abaixo para agendar uma consultoria com a Contabilis.
      </p>

      {/* Card do formulário */}
      <div style={{
        marginTop: '30px',
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        borderTop: `4px solid ${COLORS.dourado}`,
        padding: '32px',
        maxWidth: '440px',
        boxShadow: '0 4px 16px rgba(26,60,94,0.10)',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>

          <label style={labelStyle}>Nome</label>
          <input
            type="text"
            value={nome}
            onChange={e => setNome(e.target.value)}
            required
            placeholder="Seu nome completo"
            style={inputStyle}
          />

          <label style={labelStyle}>Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="seu@email.com"
            style={inputStyle}
          />

          <label style={labelStyle}>Serviço</label>
          <select
            value={servico}
            onChange={e => setServico(e.target.value)}
            required
            style={inputStyle}
          >
            <option value="">Selecione o serviço</option>
            <option value="Fechamento Fiscal">Fechamento Fiscal</option>
            <option value="Impostos">Impostos</option>
            <option value="Relatórios">Relatórios</option>
            <option value="Consultoria Online">Consultoria Online</option>
          </select>

          <label style={labelStyle}>Data desejada</label>
          <input
            type="date"
            value={data}
            onChange={e => setData(e.target.value)}
            required
            style={inputStyle}
          />

          {/* Botão */}
          <button
            type="submit"
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
            onClick={handleSubmit}
            style={{
              marginTop: '28px',
              padding: '12px',
              backgroundColor: btnHovered ? COLORS.offWhite : COLORS.dourado,
              color: COLORS.azulEscuro,
              border: `2px solid ${COLORS.dourado}`,
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '16px',
              transition: 'all 0.2s ease',
            }}
          >
            Agendar Consultoria
          </button>

        </div>
      </div>
    </div>
  );
};

export default Agendamento;