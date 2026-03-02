import React from 'react';
import CardServico from '../components/CardServico';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const servicos = [
  {
    title: 'Fechamento Fiscal',
    description: 'Gerenciamento completo do fechamento contábil mensal, garantindo precisão e conformidade.',
  },
  {
    title: 'Cálculo de Impostos',
    description: 'Organização, cálculo e envio de impostos de acordo com a legislação vigente.',
  },
  {
    title: 'Relatórios Personalizados',
    description: 'Geração de relatórios detalhados para acompanhamento financeiro e fiscal dos clientes.',
  },
  {
    title: 'Agendamento de Serviços',
    description: 'Agende consultorias e tarefas fiscais diretamente pela plataforma, com praticidade.',
  },
  {
    title: 'Gestão de Redes Sociais',
    description: 'Publicação automática em Facebook, Instagram, TikTok e YouTube para escritórios contábeis.',
  },
  {
    title: 'Consultoria Online',
    description: 'Atendimento especializado por videoconferência para resolver dúvidas fiscais e contábeis.',
  },
  {
    title: 'Planejamento Tributário',
    description: 'Estratégias personalizadas para redução legal da carga tributária da sua empresa.',
  },
  {
    title: 'Obrigações Acessórias',
    description: 'Controle e entrega de declarações como SPED, DCTF, EFD e demais obrigações fiscais.',
  },
  {
    title: 'Folha de Pagamento',
    description: 'Gestão completa da folha de pagamento, encargos sociais e conformidade trabalhista.',
  },
];

const Servicos: React.FC = () => {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}>

      {/* Hero Section */}
      <div style={{
        backgroundColor: COLORS.azulEscuro,
        padding: '50px 40px',
        textAlign: 'center',
      }}>
        <h1 style={{ fontSize: '36px', color: COLORS.offWhite, margin: '0 0 10px 0' }}>
          Nossos Serviços
        </h1>
        <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 16px auto' }} />
        <p style={{ fontSize: '18px', color: '#CBD5E0', maxWidth: '580px', margin: '0 auto', lineHeight: '1.7' }}>
          Conheça as soluções que a Contabilis oferece para escritórios de contabilidade.
        </p>
      </div>

      {/* Cards Section */}
      <div style={{ flex: 1, padding: '50px 40px' }}>
        <h2 style={{ color: COLORS.azulEscuro, fontSize: '22px', marginBottom: '8px', marginTop: '0', textAlign: 'center' }}>
          O que oferecemos
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 36px auto' }} />

        <div style={{
          display: 'flex',
          gap: '24px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {servicos.map((s, i) => (
            <CardServico key={i} title={s.title} description={s.description} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        backgroundColor: COLORS.azulEscuro,
        padding: '44px 40px',
        textAlign: 'center',
      }}>
        <h2 style={{ color: COLORS.offWhite, fontSize: '22px', margin: '0 0 8px 0' }}>
          Precisa de algum desses serviços?
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 22px auto' }} />
        <a
          href="/agendamento"
          style={{
            display: 'inline-block',
            padding: '13px 34px',
            backgroundColor: COLORS.dourado,
            color: COLORS.azulEscuro,
            fontWeight: 'bold',
            fontSize: '16px',
            borderRadius: '8px',
            textDecoration: 'none',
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

export default Servicos;