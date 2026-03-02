import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
};

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/agendamento', label: 'Agendar' },
];

const Navbar: React.FC = () => {
  // ✅ Fix 1: useState<string | null> em vez de useState(null)
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <nav style={{
      backgroundColor: COLORS.azulEscuro,
      borderBottom: `3px solid ${COLORS.dourado}`,
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      position: 'relative',
      zIndex: 100,
    }}>

      {/* Barra principal */}
      <div style={{
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>

        {/* Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontWeight: 'bold', fontSize: '20px', color: COLORS.offWhite, letterSpacing: '0.5px' }}>
            Contabilis
          </span>
          <div style={{ width: '40px', height: '2px', backgroundColor: COLORS.dourado }} />
          <span style={{ fontSize: '11px', color: COLORS.dourado, letterSpacing: '1px' }}>
            CONSULTORIA & GESTÃO FISCAL
          </span>
        </div>

        {/* ✅ Fix 2: <Link> em vez de <a href="#"> — resolve anchor-is-valid */}
        {/* Links desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} className="desktop-menu">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onMouseEnter={() => setHovered(link.to)}
              onMouseLeave={() => setHovered(null)}
              style={{
                margin: '0 4px',
                padding: '6px 12px',
                color: hovered === link.to ? COLORS.dourado : COLORS.offWhite,
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: hovered === link.to ? 'bold' : 'normal',
                borderBottom: hovered === link.to ? `2px solid ${COLORS.dourado}` : '2px solid transparent',
                transition: 'all 0.2s ease',
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* Botão Login desktop */}
          <Link
            to="/login"
            onMouseEnter={() => setHovered('login')}
            onMouseLeave={() => setHovered(null)}
            style={{
              marginLeft: '12px',
              padding: '8px 20px',
              backgroundColor: hovered === 'login' ? COLORS.offWhite : COLORS.dourado,
              color: COLORS.azulEscuro,
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '14px',
              borderRadius: '6px',
              transition: 'all 0.2s ease',
            }}
          >
            Login
          </Link>
        </div>

        {/* Botão hamburguer (mobile) */}
        <button
          onClick={() => setMenuAberto(!menuAberto)}
          className="hamburger"
          aria-label="Abrir menu"
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
          }}
        >
          <div style={{
            width: '24px', height: '2px', backgroundColor: COLORS.offWhite, borderRadius: '2px',
            transform: menuAberto ? 'rotate(45deg) translate(5px, 5px)' : 'none',
            transition: 'all 0.25s ease',
          }} />
          <div style={{
            width: '24px', height: '2px', backgroundColor: COLORS.offWhite, borderRadius: '2px',
            opacity: menuAberto ? 0 : 1,
            transition: 'all 0.25s ease',
          }} />
          <div style={{
            width: '24px', height: '2px', backgroundColor: COLORS.offWhite, borderRadius: '2px',
            transform: menuAberto ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            transition: 'all 0.25s ease',
          }} />
        </button>
      </div>

      {/* Menu mobile dropdown */}
      {menuAberto && (
        <div
          className="mobile-menu"
          style={{
            backgroundColor: COLORS.azulEscuro,
            borderTop: '1px solid rgba(201,168,76,0.3)',
            padding: '10px 0 20px 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          {/* ✅ Link em vez de <a> — resolve anchor-is-valid no mobile */}
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuAberto(false)}
              style={{
                width: '100%',
                padding: '12px 30px',
                color: COLORS.offWhite,
                textDecoration: 'none',
                fontSize: '16px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                boxSizing: 'border-box' as const,
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = COLORS.dourado)}
              onMouseLeave={e => (e.currentTarget.style.color = COLORS.offWhite)}
            >
              {link.label}
            </Link>
          ))}

          {/* Botão Login mobile */}
          <Link
            to="/login"
            onClick={() => setMenuAberto(false)}
            style={{
              marginTop: '12px',
              padding: '10px 40px',
              backgroundColor: COLORS.dourado,
              color: COLORS.azulEscuro,
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '15px',
              borderRadius: '6px',
            }}
          >
            Login
          </Link>
        </div>
      )}

      {/* CSS responsivo */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .hamburger    { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu  { display: none !important; }
          .hamburger    { display: none !important; }
        }
      `}</style>

    </nav>
  );
};

export default Navbar;