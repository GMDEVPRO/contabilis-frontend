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

      {/* ── BOTÃO FLUTUANTE WHATSAPP ── */}
      <a
        href="https://wa.me/5511958567231"
        target="_blank"
        rel="noopener noreferrer"
        title="Fale comigo no WhatsApp"
        style={{
          position: 'fixed',
          right: '24px',
          bottom: '24px',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: '#25D366',
          color: '#fff',
          padding: '12px 20px',
          borderRadius: '50px',
          textDecoration: 'none',
          fontFamily: 'Arial, sans-serif',
          fontWeight: 'bold',
          fontSize: '14px',
          boxShadow: '0 4px 16px rgba(37,211,102,0.4)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-3px)';
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 24px rgba(37,211,102,0.5)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
          (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 16px rgba(37,211,102,0.4)';
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32" fill="white">
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.827.74 5.476 2.031 7.775L0 32l8.437-2.008A15.93 15.93 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.27 22.098c-.344.969-1.693 1.774-2.784 2.008-.743.158-1.712.284-4.973-1.068-4.176-1.714-6.868-5.96-7.077-6.234-.2-.274-1.69-2.25-1.69-4.293s1.063-3.044 1.44-3.463c.378-.42.823-.524 1.098-.524.274 0 .549.003.79.014.254.012.594-.096.93.71.344.83 1.169 2.872 1.27 3.08.102.207.17.449.033.723-.136.274-.204.444-.407.683-.203.24-.427.535-.61.719-.203.203-.414.422-.178.828.236.407 1.05 1.73 2.254 2.802 1.549 1.38 2.854 1.806 3.261 2.01.407.202.644.169.882-.102.238-.27 1.02-1.188 1.291-1.596.27-.407.54-.34.91-.204.37.136 2.352 1.108 2.758 1.31.407.204.677.306.776.475.1.169.1.979-.244 1.948z"/>
        </svg>
        Fale comigo
      </a>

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