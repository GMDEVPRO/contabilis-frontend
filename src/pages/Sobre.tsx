import React from 'react';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

const Sobre: React.FC = () => {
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
          Sobre a Contabilis
        </h1>
        <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, margin: '0 auto 16px auto' }} />
        <p style={{ fontSize: '17px', color: '#CBD5E0', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' }}>
          Conheça a nossa história, missão e os valores que guiam o nosso trabalho.
        </p>
      </div>

      {/* Seção 50/50 — Imagem + Texto */}
      <div style={{
        flex: 1,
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
          {/* Overlay azul semi-transparente */}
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

          {/* Destaques */}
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

          <a
            href="/agendamento"
            style={{
              marginTop: '24px',
              display: 'inline-block',
              padding: '12px 30px',
              backgroundColor: COLORS.dourado,
              color: COLORS.azulEscuro,
              fontWeight: 'bold',
              fontSize: '15px',
              borderRadius: '8px',
              textDecoration: 'none',
              alignSelf: 'center',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Fale com um especialista
          </a>
        </div>
      </div>

    </div>
  );
};

export default Sobre;