import React from 'react';

const Sobre: React.FC = () => {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '32px', color: '#333' }}>Sobre a Contabilis</h1>
      <p style={{ fontSize: '18px', marginTop: '10px', color: '#555' }}>
        A Contabilis – Consultoria e Gestão Fiscal Online foi criada para auxiliar
        escritórios de contabilidade a organizar seus serviços fiscais, 
        fechamentos mensais e tarefas administrativas.
      </p>
      <p style={{ fontSize: '18px', marginTop: '10px', color: '#555' }}>
        Nosso objetivo é oferecer uma plataforma completa, segura e moderna, 
        permitindo que contadores e clientes tenham acesso rápido a informações,
        pagamentos e publicações em redes sociais relacionadas à gestão contábil.
      </p>
    </div>
  );
}

export default Sobre;