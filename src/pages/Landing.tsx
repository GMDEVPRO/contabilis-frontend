import React from 'react';
import CardServico from '../components/CardServico';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const Landing: React.FC = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: COLORS.offWhite, minHeight: '100vh' }}>

      {/* Hero Section */}
      <div style={{
        backgroundColor: COLORS.azulEscuro,
        padding: '60px 40px',
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: '38px', color: COLORS.offWhite, marginBottom: '8px' }}>
          Bem-vindo à Contabilis
        </h1>

        {/* Linha dourada centralizada */}
        <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 20px auto' }} />

        <p style={{ fontSize: '18px', color: '#CBD5E0', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7' }}>
          Consultoria e Gestão Fiscal Online, auxiliando escritórios de contabilidade
          a organizar serviços fiscais e fechamentos mensais.
        </p>
      </div>

      {/* Seção de Serviços */}
      <div style={{ padding: '50px 40px' }}>
        <h2 style={{ color: COLORS.azulEscuro, fontSize: '26px', marginBottom: '8px', marginTop: '0' }}>
          Nossos Serviços
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '30px' }} />

        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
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

      {/* CTA Section */}
      <div style={{
        backgroundColor: COLORS.azulEscuro,
        padding: '50px 40px',
        textAlign: 'center',
      }}>
        <h2 style={{ color: COLORS.offWhite, fontSize: '24px', marginBottom: '8px' }}>
          Pronto para organizar sua gestão fiscal?
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 24px auto' }} />
        <a
          href="/agendamento"
          style={{
            display: 'inline-block',
            padding: '14px 36px',
            backgroundColor: COLORS.dourado,
            color: COLORS.azulEscuro,
            fontWeight: 'bold',
            fontSize: '16px',
            borderRadius: '8px',
            textDecoration: 'none',
            transition: 'opacity 0.2s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Agendar Consultoria
        </a>
      </div>

    </div>
  );
};

export default Landing;