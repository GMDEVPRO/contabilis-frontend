import React from 'react';
import CardServico from '../components/CardServico';

const Landing: React.FC = () => {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      
      {/* Título principal */}
      <h1 style={{ fontSize: '32px', color: '#333' }}>
        Bem-vindo à Contabilis
      </h1>
      <p style={{ fontSize: '18px', marginTop: '10px', color: '#555' }}>
        Consultoria e Gestão Fiscal Online, auxiliando escritórios de contabilidade
        a organizar serviços fiscais e fechamentos mensais.
      </p>

      {/* Seção de Serviços */}
      <h2 style={{ marginTop: '40px', color: '#333' }}>Nossos Serviços</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
        <CardServico 
          title="Fechamento Fiscal" 
          description="Gerenciamento completo do fechamento contábil mensal."
        />
        <CardServico 
          title="Impostos" 
          description="Organização e cálculo de impostos de acordo com a legislação."
        />
        <CardServico 
          title="Relatórios" 
          description="Geração de relatórios detalhados para clientes e acompanhamento de tarefas fiscais."
        />
      </div>

    </div>
  );
}

export default Landing;