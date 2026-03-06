import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';

const COLORS = {
  azulEscuro: '#1A3C5E',
  offWhite: '#F8F8F8',
  dourado: '#C9A84C',
  textoSecundario: '#4A4A4A',
};

type FormaPagamento = 'CARTAO_CREDITO' | 'CARTAO_DEBITO' | 'PIX' | 'BOLETO';

interface Agendamento {
  id: number;
  servico: { titulo: string; preco: number };
  data: string;
  status: string;
}

const Pagamento: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [agendamento, setAgendamento] = useState<Agendamento | null>(null);
  const [formaPagamento, setFormaPagamento] = useState<FormaPagamento>('PIX');
  const [loading, setLoading] = useState(false);
  const [loadingAgendamento, setLoadingAgendamento] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  // Campos cartão
  const [numeroCartao, setNumeroCartao] = useState('');
  const [nomeCartao, setNomeCartao] = useState('');
  const [validade, setValidade] = useState('');
  const [cvv, setCvv] = useState('');

  // Pega o agendamentoId da URL ou do state da navegação
  const agendamentoId = new URLSearchParams(location.search).get('agendamentoId')
    || location.state?.agendamentoId;

  useEffect(() => {
    const buscarAgendamento = async () => {
      if (!agendamentoId) {
        setErro('Nenhum agendamento selecionado.');
        setLoadingAgendamento(false);
        return;
      }
      try {
        const response = await api.get(`/api/agendamentos/${agendamentoId}`);
        setAgendamento(response.data);
      } catch {
        setErro('Erro ao carregar agendamento.');
      } finally {
        setLoadingAgendamento(false);
      }
    };
    buscarAgendamento();
  }, [agendamentoId]);

  const formas = [
    { value: 'PIX', label: 'PIX', icon: '⚡' },
    { value: 'CARTAO_DEBITO', label: 'Cartão de Débito', icon: '💳' },
    { value: 'BOLETO', label: 'Boleto', icon: '📄' },
  ];

  const handlePagar = async () => {
    setErro('');
    setSucesso('');

    if (!agendamento) {
      setErro('Nenhum agendamento selecionado.');
      return;
    }

    if (formaPagamento === 'CARTAO_DEBITO'
      && (!numeroCartao || !nomeCartao || !validade || !cvv)) {
      setErro('Preencha todos os dados do cartão.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/api/pagamentos', {
        agendamentoId: agendamento.id,
        valor: agendamento.servico.preco,
        formaPagamento,
      });

      setSucesso('Pagamento realizado com sucesso! Redirecionando...');
      setTimeout(() => navigate('/cliente'), 2000);
    } catch (e: any) {
      setErro(e.response?.data?.message || 'Erro ao processar pagamento. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const formatarCartao = (valor: string) => {
    return valor.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19);
  };

  const formatarValidade = (valor: string) => {
    return valor.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: COLORS.offWhite,
      minHeight: '100vh',
      padding: '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>

      {/* Título */}
      <h1 style={{ fontSize: '30px', color: COLORS.azulEscuro, marginBottom: '8px', textAlign: 'center' }}>
        Pagamento
      </h1>
      <div style={{ width: '60px', height: '3px', backgroundColor: COLORS.dourado, marginBottom: '32px' }} />

      <div style={{
        display: 'flex',
        gap: '24px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        width: '100%',
        maxWidth: '900px',
      }}>

        {/* ── RESUMO DO AGENDAMENTO ── */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          borderTop: `4px solid ${COLORS.dourado}`,
          padding: '28px',
          flex: '1 1 260px',
          maxWidth: '300px',
          boxShadow: '0 4px 16px rgba(26,60,94,0.08)',
          height: 'fit-content',
        }}>
          <h2 style={{ fontSize: '18px', color: COLORS.azulEscuro, margin: '0 0 16px 0' }}>
            Resumo do Pedido
          </h2>
          <div style={{ width: '40px', height: '2px', backgroundColor: COLORS.dourado, marginBottom: '20px' }} />

          {loadingAgendamento ? (
            <p style={{ color: COLORS.textoSecundario, fontSize: '14px' }}>Carregando...</p>
          ) : agendamento ? (
            <>
              <div style={{ marginBottom: '14px' }}>
                <p style={{ margin: 0, fontSize: '12px', color: COLORS.textoSecundario }}>SERVIÇO</p>
                <p style={{ margin: '4px 0 0 0', fontSize: '15px', fontWeight: 'bold', color: COLORS.azulEscuro }}>
                  {agendamento.servico.titulo}
                </p>
              </div>
              <div style={{ marginBottom: '14px' }}>
                <p style={{ margin: 0, fontSize: '12px', color: COLORS.textoSecundario }}>DATA</p>
                <p style={{ margin: '4px 0 0 0', fontSize: '15px', color: COLORS.azulEscuro }}>
                  {new Date(agendamento.data).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <div style={{ marginBottom: '14px' }}>
                <p style={{ margin: 0, fontSize: '12px', color: COLORS.textoSecundario }}>STATUS</p>
                <span style={{
                  display: 'inline-block',
                  marginTop: '4px',
                  padding: '3px 10px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  backgroundColor: '#FEF3C7',
                  color: '#92400E',
                }}>
                  {agendamento.status}
                </span>
              </div>
              <div style={{
                borderTop: '1px solid #E5E7EB',
                paddingTop: '14px',
                marginTop: '14px',
              }}>
                <p style={{ margin: 0, fontSize: '12px', color: COLORS.textoSecundario }}>TOTAL</p>
                <p style={{ margin: '4px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: COLORS.dourado }}>
                  R$ {agendamento.servico.preco.toFixed(2)}
                </p>
              </div>
            </>
          ) : (
            <p style={{ color: '#B91C1C', fontSize: '14px' }}>Agendamento não encontrado.</p>
          )}
        </div>

        {/* ── FORMULÁRIO DE PAGAMENTO ── */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          borderTop: `4px solid ${COLORS.dourado}`,
          padding: '28px',
          flex: '1 1 320px',
          maxWidth: '520px',
          boxShadow: '0 4px 16px rgba(26,60,94,0.08)',
        }}>
          <h2 style={{ fontSize: '18px', color: COLORS.azulEscuro, margin: '0 0 16px 0' }}>
            Forma de Pagamento
          </h2>
          <div style={{ width: '40px', height: '2px', backgroundColor: COLORS.dourado, marginBottom: '20px' }} />

          {/* Erro / Sucesso */}
          {erro && (
            <div style={{
              backgroundColor: '#FEE2E2', border: '1px solid #FCA5A5',
              borderRadius: '6px', padding: '10px 14px', marginBottom: '16px',
              fontSize: '14px', color: '#B91C1C',
            }}>
              ⚠️ {erro}
            </div>
          )}
          {sucesso && (
            <div style={{
              backgroundColor: '#DCFCE7', border: '1px solid #86EFAC',
              borderRadius: '6px', padding: '10px 14px', marginBottom: '16px',
              fontSize: '14px', color: '#166534',
            }}>
              ✅ {sucesso}
            </div>
          )}

          {/* Seleção da forma */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
            {formas.map(f => (
              <button
                key={f.value}
                onClick={() => setFormaPagamento(f.value as FormaPagamento)}
                style={{
                  flex: '1 1 100px',
                  padding: '10px 8px',
                  borderRadius: '8px',
                  border: formaPagamento === f.value
                    ? `2px solid ${COLORS.dourado}`
                    : '2px solid #E5E7EB',
                  backgroundColor: formaPagamento === f.value ? '#FFFBEB' : '#fff',
                  color: formaPagamento === f.value ? COLORS.azulEscuro : COLORS.textoSecundario,
                  fontWeight: formaPagamento === f.value ? 'bold' : 'normal',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>{f.icon}</div>
                {f.label}
              </button>
            ))}
          </div>

          {/* PIX */}
          {formaPagamento === 'PIX' && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{
                width: '120px', height: '120px', margin: '0 auto 16px',
                backgroundColor: COLORS.offWhite, borderRadius: '8px',
                border: `2px dashed ${COLORS.dourado}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '40px',
              }}>
                ⚡
              </div>
              <p style={{ color: COLORS.textoSecundario, fontSize: '14px', margin: '0 0 8px 0' }}>
                Chave PIX da Contabilis:
              </p>
              <p style={{
                fontWeight: 'bold', color: COLORS.azulEscuro, fontSize: '15px',
                backgroundColor: COLORS.offWhite, padding: '10px', borderRadius: '6px',
                letterSpacing: '1px',
              }}>
                11958567231
              </p>
              <p style={{ color: COLORS.textoSecundario, fontSize: '12px', marginTop: '8px' }}>
                Após o pagamento, envie o comprovante via WhatsApp.
              </p>
            </div>
          )}

          {/* BOLETO */}
          {formaPagamento === 'BOLETO' && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📄</div>
              <p style={{ color: COLORS.textoSecundario, fontSize: '14px', margin: '0 0 16px 0' }}>
                O boleto será gerado após a confirmação e enviado para o seu email.
              </p>
              <p style={{ color: COLORS.textoSecundario, fontSize: '12px' }}>
                Prazo de vencimento: 3 dias úteis.
              </p>
            </div>
          )}

          {/* CARTÃO DÉBITO */}
          {formaPagamento === 'CARTAO_DEBITO' && (
            <div>
              <label style={{ fontSize: '13px', fontWeight: 'bold', color: COLORS.azulEscuro }}>
                Número do Cartão
              </label>
              <input
                type="text"
                value={numeroCartao}
                onChange={e => setNumeroCartao(formatarCartao(e.target.value))}
                placeholder="0000 0000 0000 0000"
                maxLength={19}
                style={{
                  display: 'block', width: '100%', marginTop: '6px', marginBottom: '16px',
                  padding: '10px 12px', borderRadius: '6px', border: '1px solid #D0D7DE',
                  fontSize: '15px', color: COLORS.azulEscuro, boxSizing: 'border-box' as const,
                  outline: 'none', letterSpacing: '2px',
                }}
              />

              <label style={{ fontSize: '13px', fontWeight: 'bold', color: COLORS.azulEscuro }}>
                Nome no Cartão
              </label>
              <input
                type="text"
                value={nomeCartao}
                onChange={e => setNomeCartao(e.target.value.toUpperCase())}
                placeholder="NOME COMO NO CARTÃO"
                style={{
                  display: 'block', width: '100%', marginTop: '6px', marginBottom: '16px',
                  padding: '10px 12px', borderRadius: '6px', border: '1px solid #D0D7DE',
                  fontSize: '15px', color: COLORS.azulEscuro, boxSizing: 'border-box' as const,
                  outline: 'none',
                }}
              />

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '13px', fontWeight: 'bold', color: COLORS.azulEscuro }}>
                    Validade
                  </label>
                  <input
                    type="text"
                    value={validade}
                    onChange={e => setValidade(formatarValidade(e.target.value))}
                    placeholder="MM/AA"
                    maxLength={5}
                    style={{
                      display: 'block', width: '100%', marginTop: '6px',
                      padding: '10px 12px', borderRadius: '6px', border: '1px solid #D0D7DE',
                      fontSize: '15px', color: COLORS.azulEscuro, boxSizing: 'border-box' as const,
                      outline: 'none',
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '13px', fontWeight: 'bold', color: COLORS.azulEscuro }}>
                    CVV
                  </label>
                  <input
                    type="text"
                    value={cvv}
                    onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                    placeholder="000"
                    maxLength={3}
                    style={{
                      display: 'block', width: '100%', marginTop: '6px',
                      padding: '10px 12px', borderRadius: '6px', border: '1px solid #D0D7DE',
                      fontSize: '15px', color: COLORS.azulEscuro, boxSizing: 'border-box' as const,
                      outline: 'none',
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Botão pagar */}
          <button
            onClick={handlePagar}
            disabled={loading || !agendamento}
            style={{
              marginTop: '28px',
              width: '100%',
              padding: '14px',
              backgroundColor: loading ? '#e0c97a' : COLORS.dourado,
              color: COLORS.azulEscuro,
              border: `2px solid ${COLORS.dourado}`,
              borderRadius: '8px',
              cursor: loading || !agendamento ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              fontSize: '16px',
              transition: 'all 0.2s ease',
            }}
          >
            {loading ? 'Processando...' : `Pagar R$ ${agendamento?.servico.preco.toFixed(2) || '0,00'}`}
          </button>

          <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '12px', color: COLORS.textoSecundario }}>
            🔒 Pagamento seguro e criptografado
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pagamento;