import React from 'react';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const testemunhos = [
  {
    nome: 'Ana Paula Ferreira',
    cargo: 'Sócia — Ferreira & Associados Contabilidade',
    texto: 'A Contabilis transformou a forma como fechamos o mês. Antes, acumulávamos pendências por semanas. Hoje temos tudo organizado e no prazo. Profissionalismo impecável!',
    avatar: '👩',
  },
  {
    nome: 'Carlos Eduardo Lima',
    cargo: 'Contador — Escritório Lima & Costa',
    texto: 'Precisávamos de suporte fiscal urgente e a Contabilis atendeu com agilidade e precisão. É raro encontrar alguém que entenda tanto do operacional quanto do estratégico.',
    avatar: '👨‍💼',
  },
  {
    nome: 'Mariana Souza',
    cargo: 'Gestora Fiscal — Grupo Souza Assessoria',
    texto: 'Recomendo de olhos fechados. A expertise da equipe nos deu segurança para crescer sem medo de erros fiscais. O suporte é rápido e sempre muito atencioso.',
    avatar: '👩‍💼',
  },
  {
    nome: 'Roberto Alves',
    cargo: 'Diretor — Alves Contábil',
    texto: 'Contratamos para cobrir um período de alta demanda e ficamos tão satisfeitos que renovamos. A Contabilis virou parte essencial da nossa operação mensal.',
    avatar: '🧑‍💼',
  },
  {
    nome: 'Fernanda Costa',
    cargo: 'Contadora — FC Gestão Fiscal',
    texto: 'O que mais me surpreendeu foi a organização e a proatividade. Sempre antecipam os problemas antes que virem dor de cabeça. Não consigo imaginar o escritório sem esse suporte.',
    avatar: '👩',
  },
  {
    nome: 'Thiago Mendes',
    cargo: 'Sócio-fundador — Mendes & Rocha Contadores',
    texto: 'Excelente serviço! A comunicação é clara, os prazos são sempre respeitados e a qualidade técnica é de alto nível. Indicamos para todos os colegas do setor.',
    avatar: '👨',
  },
];

const Sobre: React.FC = () => {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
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
          Sobre a Contabilis
        </h1>
        <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 16px auto' }} />
        <p style={{ fontSize: '17px', color: '#CBD5E0', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' }}>
          Conheça a nossa história, missão e os valores que guiam o nosso trabalho.
        </p>
      </div>

      {/* Seção 50/50 — Imagem + Texto */}
      <div style={{
        display: 'flex',
        alignItems: 'stretch',
        flexWrap: 'wrap',
      }}>

        {/* Lado esquerdo — Imagem */}
        <div style={{
          flex: '1 1 50%',
          minHeight: '400px',
          backgroundImage: 'url(https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(26, 60, 94, 0.45)',
          }} />
        </div>

        {/* Lado direito — Texto */}
        <div style={{
          flex: '1 1 50%',
          padding: '60px 48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          backgroundColor: '#FFFFFF',
        }}>
          <h2 style={{ fontSize: '26px', color: COLORS.azulEscuro, margin: '0 0 10px 0' }}>
            Quem somos
          </h2>
          <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '22px' }} />

          <p style={{ fontSize: '16px', color: COLORS.textoSecundario, lineHeight: '1.8', marginBottom: '20px' }}>
            A <strong style={{ color: COLORS.azulEscuro }}>Contabilis</strong> foi criada para auxiliar escritórios de contabilidade
            a organizar seus serviços fiscais, fechamentos mensais e tarefas administrativas
            com agilidade e segurança.
          </p>
          <p style={{ fontSize: '16px', color: COLORS.textoSecundario, lineHeight: '1.8', marginBottom: '32px' }}>
            Nosso objetivo é oferecer uma plataforma completa e moderna, permitindo que
            contadores e clientes tenham acesso rápido a informações, pagamentos e publicações
            relacionadas à gestão contábil.
          </p>

          {[
            { numero: '500+', label: 'Clientes atendidos' },
            { numero: '10+', label: 'Anos de experiência' },
            { numero: '99%', label: 'Satisfação dos clientes' },
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <div style={{
                minWidth: '60px',
                textAlign: 'center',
                fontSize: '22px',
                fontWeight: 'bold',
                color: COLORS.dourado,
              }}>
                {item.numero}
              </div>
              <div style={{
                borderLeft: `2px solid ${COLORS.dourado}`,
                paddingLeft: '14px',
                fontSize: '15px',
                color: COLORS.textoSecundario,
              }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TESTEMUNHOS ── */}
      <div style={{
        padding: '70px 40px',
        backgroundColor: COLORS.offWhite,
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

          {/* Título */}
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '28px', color: COLORS.azulEscuro, margin: '0 0 10px 0' }}>
              O que dizem nossos clientes
            </h2>
            <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto' }} />
          </div>

          {/* Cards */}
          <div style={{
            display: 'flex',
            gap: '24px',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            {testemunhos.map((t) => (
              <div
                key={t.nome}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '12px',
                  padding: '32px 28px',
                  flex: '1 1 220px',
                  maxWidth: '260px',
                  boxShadow: '0 2px 16px rgba(26,60,94,0.08)',
                  borderTop: `4px solid ${COLORS.dourado}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                {/* Aspas decorativas */}
                <div style={{ fontSize: '40px', color: COLORS.dourado, lineHeight: 1, marginBottom: '-8px' }}>"</div>

                {/* Texto */}
                <p style={{
                  fontSize: '14px',
                  color: COLORS.textoSecundario,
                  lineHeight: '1.75',
                  margin: 0,
                  flex: 1,
                }}>
                  {t.texto}
                </p>

                {/* Autor */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    backgroundColor: COLORS.azulEscuro,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '22px',
                    flexShrink: 0,
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '14px', color: COLORS.azulEscuro }}>{t.nome}</div>
                    <div style={{ fontSize: '12px', color: COLORS.textoSecundario }}>{t.cargo}</div>
                  </div>
                </div>

                {/* Estrelas */}
                <div style={{ color: COLORS.dourado, fontSize: '14px', letterSpacing: '2px' }}>★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Sobre;