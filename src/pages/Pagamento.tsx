import React, { useState } from 'react';

const Pagamento: React.FC = () => {
  const [valor, setValor] = useState('');
  const [cartao, setCartao] = useState('');
  const [nome, setNome] = useState('');

  const handlePagamento = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Pagamento de R$ ${valor} realizado com sucesso!\nTitular: ${nome}\nCartão: ${cartao}`);
    // Futuramente conectar com gateway de pagamento real
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', maxWidth: '400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', color: '#333', textAlign: 'center' }}>Pagamento</h1>
      <form onSubmit={handlePagamento} style={{ display: 'flex', flexDirection: 'column', marginTop: '20px' }}>
        
        <label style={{ marginTop: '10px' }}>Valor (R$):</label>
        <input type="number" value={valor} onChange={e => setValor(e.target.value)} required style={{ padding: '8px' }} />

        <label style={{ marginTop: '10px' }}>Nome do Titular:</label>
        <input type="text" value={nome} onChange={e => setNome(e.target.value)} required style={{ padding: '8px' }} />

        <label style={{ marginTop: '10px' }}>Número do Cartão:</label>
        <input type="text" value={cartao} onChange={e => setCartao(e.target.value)} required style={{ padding: '8px' }} />

        <button type="submit" style={{ marginTop: '20px', padding: '10px', backgroundColor: '#28a745', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Pagar
        </button>
      </form>
    </div>
  );
}

export default Pagamento;