import React, { useState, useEffect } from 'react';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const CardServico: React.FC<{ title: string; description: string; icon: string }> = ({ title, description, icon }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '28px 24px',
    flex: '1 1 220px',
    maxWidth: '280px',
    width: '100%',
    boxShadow: '0 2px 12px rgba(26,60,94,0.08)',
    borderTop: `4px solid ${COLORS.dourado}`,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    boxSizing: 'border-box' as const,
  }}
    onMouseEnter={e => {
      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
      (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(26,60,94,0.15)';
    }}
    onMouseLeave={e => {
      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
      (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(26,60,94,0.08)';
    }}
  >
    <div style={{ fontSize: '32px', marginBottom: '12px' }}>{icon}</div>
    <h3 style={{ color: COLORS.azulEscuro, fontSize: '17px', marginBottom: '8px', marginTop: 0 }}>{title}</h3>
    <p style={{ color: COLORS.textoSecundario, fontSize: '14px', lineHeight: '1.6', margin: 0 }}>{description}</p>
  </div>
);

const Landing: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div style={{ fontFamily: "'Georgia', serif", backgroundColor: COLORS.offWhite, minHeight: '100vh' }}>

      {/* ── BOTÃO FLUTUANTE WHATSAPP ── */}
      <a
        href="https://wa.me/5511958567231"
        target="_blank"
        rel="noopener noreferrer"
        title="Fale comigo no WhatsApp"
        style={{
          position: 'fixed',
          right: '16px',
          bottom: '16px',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: '#25D366',
          color: '#fff',
          padding: isMobile ? '10px 14px' : '12px 20px',
          borderRadius: '50px',
          textDecoration: 'none',
          fontFamily: 'Arial, sans-serif',
          fontWeight: 'bold',
          fontSize: isMobile ? '13px' : '14px',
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
        {!isMobile && 'Fale comigo'}
      </a>

      {/* ── HERO ── */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.azulEscuro} 0%, #0f2640 100%)`,
        padding: isMobile ? '50px 20px' : '70px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(201,168,76,0.12) 0%, transparent 50%)',
          pointerEvents: 'none',
        }} />
        <h1 style={{
          fontSize: isMobile ? '28px' : '42px',
          color: COLORS.offWhite,
          marginBottom: '8px',
          letterSpacing: '1px',
          position: 'relative',
        }}>
          Olá, sou <span style={{ color: COLORS.dourado }}>Suelen Santos</span>
        </h1>
        <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 20px auto' }} />
        <p style={{
          fontSize: isMobile ? '15px' : '18px',
          color: '#CBD5E0',
          maxWidth: '600px',
          margin: '0 auto',
          lineHeight: '1.8',
          position: 'relative',
        }}>
          Especialista Fiscal com mais de 10 anos de experiência, aqui para organizar
          e transformar a gestão fiscal do seu escritório.
        </p>
      </div>

      {/* ── SOBRE MIM ── */}
      <div style={{
        padding: isMobile ? '50px 20px' : '70px 40px',
        maxWidth: '960px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        gap: isMobile ? '32px' : '50px',
        alignItems: 'center',
      }}>

        {/* Foto — centralizada no mobile */}
        <div style={{ flexShrink: 0, display: 'flex', justifyContent: 'center', width: isMobile ? '100%' : 'auto' }}>
          <div style={{
            width: isMobile ? '200px' : '260px',
            height: isMobile ? '200px' : '260px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${COLORS.azulEscuro}, #2a5a8e)`,
            border: `5px solid ${COLORS.dourado}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(26,60,94,0.2)',
            overflow: 'hidden',
          }}>
            <img
              src="/images/suelen.jpeg"
              alt="Suelen Santos"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
        </div>

        {/* Texto — centralizado no mobile */}
        <div style={{
          flex: 1,
          minWidth: '0',
          textAlign: isMobile ? 'center' : 'left',
        }}>
          <p style={{
            display: 'inline-block',
            backgroundColor: COLORS.dourado,
            color: COLORS.azulEscuro,
            fontWeight: 'bold',
            fontSize: '12px',
            letterSpacing: '2px',
            padding: '4px 12px',
            borderRadius: '4px',
            marginBottom: '16px',
            fontFamily: 'Arial, sans-serif',
            textTransform: 'uppercase' as const,
          }}>
            Quem sou eu
          </p>

          <h2 style={{
            color: COLORS.azulEscuro,
            fontSize: isMobile ? '22px' : '28px',
            marginTop: 0,
            marginBottom: '16px',
            lineHeight: '1.3',
          }}>
            Especialista Fiscal com mais de <span style={{ color: COLORS.dourado }}>10 anos</span> de experiência
          </h2>

          <div style={{
            width: '50px',
            height: '3px',
            backgroundColor: COLORS.dourado,
            marginBottom: '20px',
            marginLeft: isMobile ? 'auto' : '0',
            marginRight: isMobile ? 'auto' : '0',
          }} />

          <p style={{ color: COLORS.textoSecundario, fontSize: '16px', lineHeight: '1.85', marginTop: 0, marginBottom: '16px' }}>
            Uma trajetória de mais de 10 anos na área fiscal me deu algo valioso: a visão de quem esteve dentro de
            muitos escritórios e entendeu onde o sistema quebra. <strong style={{ color: COLORS.azulEscuro }}>Fechamentos atrasados,
            equipes no limite, demandas sem resposta</strong> — problemas reais que me motivaram a criar a Contabilis.
          </p>

          <p style={{ color: COLORS.textoSecundario, fontSize: '16px', lineHeight: '1.85', marginTop: 0, marginBottom: '24px' }}>
            Hoje, sou a especialista que o seu escritório precisava encontrar.
          </p>

          {/* Selos de credibilidade */}
          <div style={{
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap' as const,
            justifyContent: isMobile ? 'center' : 'flex-start',
          }}>
            {[
              { numero: '+10', label: 'Anos de experiência' },
              { numero: '100%', label: 'Online e flexível' },
              { numero: '∞', label: 'Compromisso com resultado' },
            ].map((item) => (
              <div key={item.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '22px', fontWeight: 'bold', color: COLORS.dourado }}>{item.numero}</div>
                <div style={{ fontSize: '12px', color: COLORS.textoSecundario, fontFamily: 'Arial, sans-serif' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divisor */}
      <div style={{ width: '80px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 60px auto' }} />

      {/* ── SERVIÇOS ── */}
      <div style={{ padding: isMobile ? '0 20px 60px' : '0 40px 60px' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          <h2 style={{
            color: COLORS.azulEscuro,
            fontSize: isMobile ? '22px' : '26px',
            marginBottom: '8px',
            marginTop: '0',
            textAlign: isMobile ? 'center' : 'left',
          }}>
            Meus Serviços
          </h2>
          <div style={{
            width: '50px',
            height: '3px',
            backgroundColor: COLORS.dourado,
            marginBottom: '36px',
            marginLeft: isMobile ? 'auto' : '0',
            marginRight: isMobile ? 'auto' : '0',
          }} />

          <div style={{
            display: 'flex',
            gap: '24px',
            flexWrap: 'wrap' as const,
            justifyContent: isMobile ? 'center' : 'flex-start',
          }}>
            <CardServico icon="📋" title="Fechamento Fiscal" description="Gerenciamento completo do fechamento contábil mensal, garantindo prazos e conformidade." />
            <CardServico icon="🧾" title="Impostos" description="Organização e cálculo de impostos de acordo com a legislação vigente, sem erros." />
            <CardServico icon="📊" title="Relatórios" description="Geração de relatórios detalhados para clientes e acompanhamento de tarefas fiscais." />
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.azulEscuro} 0%, #0f2640 100%)`,
        padding: isMobile ? '50px 20px' : '60px 40px',
        textAlign: 'center',
      }}>
        <h2 style={{ color: COLORS.offWhite, fontSize: isMobile ? '20px' : '26px', marginBottom: '8px' }}>
          Pronto para organizar sua gestão fiscal?
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 28px auto' }} />
        <p style={{ color: '#CBD5E0', fontSize: '16px', maxWidth: '480px', margin: '0 auto 32px' }}>
          Vamos conversar sobre como a Contabilis pode ajudar o seu escritório.
        </p>
        <a
          href="/agendamento"
          style={{
            display: 'inline-block',
            padding: '16px 42px',
            backgroundColor: COLORS.dourado,
            color: COLORS.azulEscuro,
            fontWeight: 'bold',
            fontSize: '16px',
            borderRadius: '8px',
            textDecoration: 'none',
            letterSpacing: '0.5px',
            fontFamily: 'Arial, sans-serif',
            transition: 'opacity 0.2s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Agendar Consultoria →
        </a>
      </div>

    </div>
  );
};

export default Landing;
