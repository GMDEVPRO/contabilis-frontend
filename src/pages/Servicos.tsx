import React from 'react';
import CardServico from '../components/CardServico';

const Servicos: React.FC = () => {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '32px', color: '#333' }}>Nossos Serviços</h1>
      <p style={{ fontSize: '18px', marginTop: '10px', color: '#555' }}>
        Conheça as soluções que a Contabilis oferece para escritórios de contabilidade:
      </p>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
        <CardServico 
          title="Fechamento Fiscal" 
          description="Gerenciamento completo do fechamento contábil mensal, garantindo precisão e conformidade." 
        />
        <CardServico 
          title="Cálculo de Impostos" 
          description="Organização, cálculo e envio de impostos de acordo com a legislação vigente." 
        />
        <CardServico 
          title="Relatórios Personalizados" 
          description="Geração de relatórios detalhados para acompanhamento financeiro e fiscal dos clientes." 
        />
        <CardServico 
          title="Agendamento de Serviços" 
          description="Agende consultorias e tarefas fiscais diretamente pela plataforma." 
        />
        <CardServico 
          title="Gestão de Redes Sociais" 
          description="Publicação automática em Facebook, Instagram, TikTok e YouTube para escritórios contábeis." 
        />
      </div>
    </div>
  );
}

export default Servicos;