"use client";

import React from "react";

export default function PropostaBomparPage() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="bompar-proposal-root" style={{ background: "#F1F5F9", color: "#0F172A", minHeight: "100vh", fontFamily: "'Inter', sans-serif" }}>
      
      {/* IMPRESSION / PDF & SCREEN LIGHT THEME STYLES INJECTED */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');

        .bompar-proposal-root {
          font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Screen light theme & responsive overrides */
        @media screen {
          .glass-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.05);
          }
          .glass-card-accent {
            background: linear-gradient(135deg, rgba(180, 44, 44, 0.04) 0%, rgba(20, 52, 114, 0.06) 100%);
            border: 1px solid rgba(180, 44, 44, 0.25);
          }
          .hover-glow:hover {
            box-shadow: 0 8px 25px rgba(180, 44, 44, 0.15);
            transform: translateY(-2px);
            transition: all 0.25s ease;
          }
          .page-break {
            display: block;
            border-top: 1px dashed #CBD5E1;
            margin: 32px 0;
          }
        }

        /* Mobile & Tablet Responsive Engine (Screen only) */
        @media screen and (max-width: 640px) {
          .bompar-action-bar-inner {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 12px !important;
          }
          .bompar-action-buttons {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            width: 100% !important;
            gap: 8px !important;
          }
          .bompar-action-btn {
            justify-content: center !important;
            padding: 10px 8px !important;
            font-size: 12px !important;
            width: 100% !important;
            text-align: center !important;
          }
          .document-wrapper {
            padding: 14px 12px 40px 12px !important;
          }
          .header-bar-mobile {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 10px !important;
          }
          .header-bar-mobile > div {
            text-align: left !important;
          }
          .hero-card-mobile {
            padding: 22px 16px !important;
            border-radius: 16px !important;
          }
          .hero-title-mobile {
            font-size: 20px !important;
            line-height: 1.3 !important;
          }
          .hero-meta-mobile {
            flex-direction: column !important;
            gap: 10px !important;
          }
          .grid-desafio-solucao {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .grid-indicadores {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 8px !important;
          }
          .indicator-card {
            padding: 12px 8px !important;
          }
          .indicator-val {
            font-size: 20px !important;
          }
          .grid-comparativo {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
          .grid-investimento {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .esg-table-wrapper {
            overflow-x: auto !important;
            -webkit-overflow-scrolling: touch !important;
            margin-bottom: 12px !important;
          }
          .esg-table {
            min-width: 520px !important;
          }
          .cta-final-box {
            padding: 16px 12px !important;
          }
          .cta-contact-mobile {
            flex-direction: column !important;
            gap: 8px !important;
          }
        }

        @media screen and (max-width: 420px) {
          .bompar-action-buttons {
            grid-template-columns: 1fr !important;
          }
        }

        /* PDF & Print Formatting Engine */
        @media print {
          @page {
            size: A4 portrait;
            margin: 8mm 10mm 8mm 10mm;
          }

          html, body {
            background: #FFFFFF !important;
            color: #0F172A !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .no-print {
            display: none !important;
          }

          .bompar-proposal-root {
            background: #FFFFFF !important;
            color: #0F172A !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          .document-wrapper {
            padding: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
          }

          .page-break {
            display: none !important;
          }

          .print-page {
            min-height: 275mm !important;
            max-height: 278mm !important;
            padding: 2mm 0 !important;
            margin: 0 !important;
            box-sizing: border-box !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            page-break-after: always !important;
            break-after: page !important;
          }

          .print-page:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }

          .print-card {
            background: #F8FAFC !important;
            border: 1px solid #E2E8F0 !important;
            color: #0F172A !important;
            box-shadow: none !important;
          }

          .print-text-dark {
            color: #0F172A !important;
          }

          .print-text-muted {
            color: #475569 !important;
          }

          .print-badge {
            background: #FEE2E2 !important;
            color: #991B1B !important;
            border: 1px solid #FCA5A5 !important;
          }

          .print-badge-orange {
            background: #FFEDD5 !important;
            color: #C2410C !important;
            border: 1px solid #FED7AA !important;
          }

          .print-gradient-header {
            background: linear-gradient(135deg, #143472 0%, #B42C2C 100%) !important;
            color: #FFFFFF !important;
          }
        }
      `}</style>

      {/* TOP ACTION BAR (Light Theme) */}
      <div className="no-print" style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid #E2E8F0",
        padding: "12px 16px"
      }}>
        <div className="bompar-action-bar-inner" style={{ maxWidth: 1000, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🤝</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#B42C2C", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                Proposta Executiva BOMPAR
              </div>
              <div style={{ fontSize: 11, color: "#64748B" }}>
                A/C: Amanda — Gestão de CEIs (Bompar Zona Leste e Região)
              </div>
            </div>
          </div>

          <div className="bompar-action-buttons" style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              onClick={handlePrint}
              className="hover-glow bompar-action-btn"
              style={{
                background: "linear-gradient(135deg, #B42C2C 0%, #991B1B 100%)",
                color: "#FFFFFF",
                border: "none",
                padding: "10px 16px",
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 4px 14px rgba(180, 44, 44, 0.25)"
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 6 2 18 2 18 9"></polyline>
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                <rect x="6" y="14" width="12" height="8"></rect>
              </svg>
              <span>Imprimir / Salvar PDF</span>
            </button>

            <a
              href="https://wa.me/5511999731501?text=Ol%C3%A1!%20Sou%20a%20Amanda,%20do%20Bompar.%20Analisei%20a%20Proposta%20Executiva%20do%20CEI%20OTTO%20e%20gostaria%20de%20agendar%20a%20apresenta%C3%A7%C3%A3o%20r%C3%A1pida%20de%2015%20minutos%20para%20conversarmos%20sobre%20o%20piloto%20gratuito%20de%2030%20dias%20nos%20nossos%20CEIs.%20Quais%20hor%C3%A1rios%20voc%C3%AA%20tem%20dispon%C3%ADveis%20na%20pr%C3%B3xima%20semana%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="bompar-action-btn"
              style={{
                background: "#16A34A",
                color: "#FFFFFF",
                padding: "10px 16px",
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 6
              }}
            >
              <span>💬 Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* DOCUMENT WRAPPER */}
      <div className="document-wrapper" style={{ maxWidth: 960, margin: "0 auto", padding: "24px 20px 60px 20px" }}>
        
        {/* ========================================================================= */}
        {/* PÁGINA 1: CAPA & PROPOSTA DE VALOR */}
        {/* ========================================================================= */}
        <div className="print-page" style={{ position: "relative", marginBottom: 32 }}>
          
          {/* Header Bar */}
          <div className="header-bar-mobile" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #E2E8F0", paddingBottom: 14, marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#B42C2C" }} />
              <div>
                <span style={{ fontSize: 14, fontWeight: 900, letterSpacing: "0.06em", color: "#0F172A" }}>
                  OTTOMATIC <span style={{ color: "#B42C2C" }}>TECH LABS</span>
                </span>
                <span style={{ fontSize: 11, display: "block", color: "#64748B" }}>Tecnologia para Educação Infantil</span>
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <span className="print-badge print-badge-orange" style={{ background: "#FEE2E2", color: "#991B1B", border: "1px solid #FCA5A5", padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
                Parceria Institucional BOMPAR
              </span>
              <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>Data: Agosto / 2026</div>
            </div>
          </div>

          {/* Main Hero Header (Destaque do Gradiente Oficial Bompar) */}
          <div className="print-gradient-header hero-card-mobile" style={{
            background: "linear-gradient(135deg, #143472 0%, #B42C2C 100%)",
            borderRadius: 24,
            padding: "36px 32px",
            color: "white",
            marginBottom: 28,
            boxShadow: "0 12px 30px rgba(180, 44, 44, 0.2)",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255, 255, 255, 0.15)", padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 800, marginBottom: 16, letterSpacing: "0.04em" }}>
                <span>🌱 PROJETO PRIMEIRA INFÂNCIA CONECTADA</span>
              </div>
              <h1 className="hero-title-mobile" style={{ fontSize: 30, fontWeight: 900, margin: "0 0 12px 0", lineHeight: 1.25, letterSpacing: "-0.02em" }}>
                Transformação Digital & Eficiência Pedagógica nos CEIs Conveniados BOMPAR
              </h1>
              <p style={{ fontSize: 15, color: "#FED7AA", margin: 0, maxWidth: 740, lineHeight: 1.6 }}>
                Proposta de otimização dos processos diários e relatórios pedagógicos para as unidades administradas pelo <strong>Centro Social Nossa Senhora do Bom Parto (BOMPAR)</strong>.
              </p>

              <div className="hero-meta-mobile" style={{ display: "flex", gap: 20, marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(255, 255, 255, 0.2)", flexWrap: "wrap" }}>
                <div>
                  <span style={{ fontSize: 11, opacity: 0.8, textTransform: "uppercase", letterSpacing: "0.05em", display: "block" }}>Instituição Beneficiada</span>
                  <strong style={{ fontSize: 13 }}>BOMPAR (Zona Leste e Região)</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, opacity: 0.8, textTransform: "uppercase", letterSpacing: "0.05em", display: "block" }}>A/C do Setor</span>
                  <strong style={{ fontSize: 13 }}>Amanda — Gestão de CEIs</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, opacity: 0.8, textTransform: "uppercase", letterSpacing: "0.05em", display: "block" }}>Modelo Tecnológico</span>
                  <strong style={{ fontSize: 13 }}>SaaS / PWA Ultraleve (Zero Instalação)</strong>
                </div>
              </div>
            </div>
          </div>

          {/* O Desafio vs A Solução (Light Cards) */}
          <div className="grid-desafio-solucao" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18, marginBottom: 28 }}>
            
            {/* Card O Desafio */}
            <div className="glass-card print-card" style={{ padding: 22, borderRadius: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 22 }}>📋</span>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#DC2626" }}>O Desafio do Modelo Atual</h3>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#475569", lineHeight: 1.6 }}>
                <li style={{ marginBottom: 8 }}><strong style={{ color: "#0F172A" }}>Burocracia em Papel:</strong> Horas preciosas gastas preenchendo cadernos de diários e fichas manuais por sala.</li>
                <li style={{ marginBottom: 8 }}><strong style={{ color: "#0F172A" }}>Sobrecarga Semestral:</strong> Redação exaustiva dos relatórios de acompanhamento pedagógico exigidos pela DRE (SME-SP).</li>
                <li><strong style={{ color: "#0F172A" }}>Histórico Fragmentado:</strong> Dificuldade em centralizar o histórico pedagógico e ocorrências diárias da turma.</li>
              </ul>
            </div>

            {/* Card A Solução */}
            <div className="glass-card glass-card-accent print-card" style={{ padding: 22, borderRadius: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 22 }}>⚡</span>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#B42C2C" }}>A Solução Ottomatic PWA</h3>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#334155", lineHeight: 1.6 }}>
                <li style={{ marginBottom: 8 }}><strong style={{ color: "#0F172A" }}>PWA sem Download (0 MB):</strong> Roda no navegador sem ocupar a memória dos celulares das salas de aula.</li>
                <li style={{ marginBottom: 8 }}><strong style={{ color: "#0F172A" }}>Relatórios DRE Automatizados:</strong> Inteligência que compila as anotações diárias em pareceres semestrais em 1 clique.</li>
                <li style={{ marginBottom: 8 }}><strong style={{ color: "#0F172A" }}>Diário Digital Integrado:</strong> Registro instantâneo de presença, rotinas pedagógicas e histórico centralizado.</li>
                <li><strong style={{ color: "#0F172A" }}>Módulo de Famílias (Opcional):</strong> Agenda e comunicação com os pais liberada sem custo adicional.</li>
              </ul>
            </div>
          </div>

          {/* Grid de Indicadores de Impacto */}
          <div className="grid-indicadores" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
            
            <div className="glass-card print-card indicator-card" style={{ padding: "16px 12px", borderRadius: 16, textAlign: "center" }}>
              <div className="indicator-val" style={{ fontSize: 24, fontWeight: 900, color: "#B42C2C" }}>-80%</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B", marginTop: 4 }}>Tempo em Burocracia</div>
            </div>

            <div className="glass-card print-card indicator-card" style={{ padding: "16px 12px", borderRadius: 16, textAlign: "center" }}>
              <div className="indicator-val" style={{ fontSize: 24, fontWeight: 900, color: "#16A34A" }}>100%</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B", marginTop: 4 }}>Padrão DRE / SME-SP</div>
            </div>

            <div className="glass-card print-card indicator-card" style={{ padding: "16px 12px", borderRadius: 16, textAlign: "center" }}>
              <div className="indicator-val" style={{ fontSize: 24, fontWeight: 900, color: "#EA580C" }}>0 MB</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B", marginTop: 4 }}>Download no Celular</div>
            </div>

            <div className="glass-card print-card indicator-card" style={{ padding: "16px 12px", borderRadius: 16, textAlign: "center" }}>
              <div className="indicator-val" style={{ fontSize: 24, fontWeight: 900, color: "#9333EA" }}>30 Dias</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B", marginTop: 4 }}>Piloto Gratuito</div>
            </div>
          </div>

          <div style={{ fontSize: 11, textAlign: "right", color: "#94A3B8", borderTop: "1px dashed #E2E8F0", paddingTop: 10 }}>
            Página 1 de 3 — Proposta Comercial BOMPAR / Ottomatic Tech Labs
          </div>
        </div>

        {/* PAGE BREAK FOR PRINT */}
        <div className="page-break" />

        {/* ========================================================================= */}
        {/* PÁGINA 2: IMPACTO OPERACIONAL E PEDAGÓGICO */}
        {/* ========================================================================= */}
        <div className="print-page" style={{ position: "relative", marginBottom: 32 }}>
          
          <div style={{ marginBottom: 20 }}>
            <span className="print-badge" style={{ background: "#FEE2E2", color: "#991B1B", border: "1px solid #FCA5A5", padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
              ARQUITETURA DE IMPACTO PEDAGÓGICO
            </span>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: "#0F172A", margin: "6px 0 0" }}>
              Tríplice Benefício Interno: Educadoras, Coordenação & Diretoria BOMPAR
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
            
            {/* Bloco 1: Educadoras */}
            <div className="glass-card print-card" style={{ padding: 20, borderRadius: 18, borderLeft: "5px solid #B42C2C" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                  👩‍🏫
                </div>
                <div>
                  <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 800, color: "#B42C2C" }}>
                    1. Para as Educadoras (Professores e Auxiliares)
                  </h3>
                  <p style={{ margin: "0 0 10px", fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                    Foco total nas crianças e eliminação de tarefas repetitivas. Registro dinâmico de alimentação, sono, troca de fraldas e momentos pedagógicos diretamente pelo celular da sala de aula.
                  </p>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 12, color: "#64748B", fontWeight: 600 }}>
                    <span>✅ Registro por voz ou cliques</span>
                    <span>✅ Sem retrabalho no final do dia</span>
                    <span>✅ Interface simplificada e intuitiva</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloco 2: Coordenação & Diretoria BOMPAR */}
            <div className="glass-card print-card" style={{ padding: 20, borderRadius: 18, borderLeft: "5px solid #EA580C" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "#FFEDD5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                  🏛️
                </div>
                <div>
                  <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 800, color: "#C2410C" }}>
                    2. Para a Coordenação Pedagógica
                  </h3>
                  <p style={{ margin: "0 0 10px", fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                    Automatização completa do relatório semestral de acompanhamento pedagógico exigido pela DRE (SME-SP). A plataforma cruza os dados do semestre e gera o documento formatado em PDF em poucos segundos.
                  </p>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 12, color: "#64748B", fontWeight: 600 }}>
                    <span>✅ Padronização técnica DRE</span>
                    <span>✅ Homologação ágil de relatórios</span>
                    <span>✅ Acompanhamento diário das salas</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloco 3: Diretoria & Mantenedora BOMPAR */}
            <div className="glass-card print-card" style={{ padding: 20, borderRadius: 18, borderLeft: "5px solid #16A34A" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "#DCFCE7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                  🏢
                </div>
                <div>
                  <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 800, color: "#15803D" }}>
                    3. Para a Diretoria & Mantenedora BOMPAR
                  </h3>
                  <p style={{ margin: "0 0 10px", fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                    Visão centralizada e em tempo real da gestão de todas as turmas e unidades administradas. Monitoramento de frequência, ocorrências pedagógicas, saúde e auditoria interna com total segurança.
                  </p>
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", fontSize: 12, color: "#64748B", fontWeight: 600 }}>
                    <span>✅ Gestão centralizada por unidade</span>
                    <span>✅ Conformidade técnica permanente</span>
                    <span>✅ Alertas de frequência e ocorrências</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloco Opcional Sem Custo Extra: Agenda & Comunicação com Famílias */}
            <div className="glass-card print-card" style={{ padding: "14px 18px", borderRadius: 16, background: "#F0F9FF", border: "1px solid #BAE6FD" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 22 }}>👨‍👩‍👧</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#0369A1" }}>
                    Módulo Adicional: Agenda & Acolhimento das Famílias (Opcional & Sem Custo Extra)
                  </div>
                  <div style={{ fontSize: 12, color: "#334155", marginTop: 2, lineHeight: 1.4 }}>
                    PWA de comunicação com os pais (avisos, mural de fotos e acompanhamento). Pode ser ativado pela gestão quando e se o CEI desejar, <strong>100% incluso no valor da plataforma</strong>.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparativo de Economia de Tempo */}
          <div className="glass-card print-card" style={{ padding: 20, borderRadius: 18, background: "#F8FAFC" }}>
            <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 800, color: "#B42C2C", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              📊 Comparativo Diário por Sala de Aula
            </h4>
            
            <div className="grid-comparativo" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ padding: 12, borderRadius: 12, background: "#FEF2F2", border: "1px solid #FCA5A5" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#DC2626", marginBottom: 4 }}>Modelo Tradicional (Papel)</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#991B1B" }}>~90 min/dia</div>
                <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>Preenchimento manual + Digitação de relatórios</div>
              </div>

              <div style={{ padding: 12, borderRadius: 12, background: "#F0FDF4", border: "1px solid #86EFAC" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#16A34A", marginBottom: 4 }}>Com Ottomatic PWA</div>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#15803D" }}>~15 min/dia</div>
                <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>Registros dinâmicos + Relatórios automáticos</div>
              </div>
            </div>
          </div>

          <div style={{ fontSize: 11, textAlign: "right", color: "#94A3B8", borderTop: "1px dashed #E2E8F0", paddingTop: 10, marginTop: "auto" }}>
            Página 2 de 3 — Proposta Comercial BOMPAR / Ottomatic Tech Labs
          </div>
        </div>

        {/* PAGE BREAK FOR PRINT */}
        <div className="page-break" />

        {/* ========================================================================= */}
        {/* PÁGINA 3: ESTRUTURA FINANCEIRA & MODALIDADES */}
        {/* ========================================================================= */}
        <div className="print-page" style={{ position: "relative" }}>
          
          <div style={{ marginBottom: 20 }}>
            <span className="print-badge-orange" style={{ background: "#FFEDD5", color: "#C2410C", border: "1px solid #FED7AA", padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800, textTransform: "uppercase" }}>
              MODELOS DE IMPLEMENTAÇÃO E INVESTIMENTO
            </span>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: "#0F172A", margin: "6px 0 0" }}>
              Estrutura Financeira Flexível & ESG
            </h2>
            <p style={{ fontSize: 13, color: "#64748B", margin: "4px 0 0" }}>
              Modelos desenhados para contratação com recursos operacionais diretos ou via captação corporativa ESG.
            </p>
          </div>

          {/* GRID DOS 3 CARDS DE VALORES */}
          <div className="grid-investimento" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 16, marginBottom: 24 }}>
            
            {/* CARD 1: PILOTO DE VALIDAÇÃO */}
            <div className="glass-card print-card" style={{ padding: 20, borderRadius: 18, position: "relative", borderTop: "4px solid #9333EA" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#7E22CE", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
                Gatilho de Entrada
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 800, color: "#0F172A" }}>
                Piloto de Validação
              </h3>
              <div style={{ fontSize: 26, fontWeight: 900, color: "#7E22CE", marginBottom: 8 }}>
                R$ 0,00 <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>/ 30 dias</span>
              </div>
              <p style={{ fontSize: 12, color: "#475569", lineHeight: 1.5, marginBottom: 12 }}>
                Teste prático em <strong>1 ou 2 turmas selecionadas do BOMPAR</strong> para comprovação real da economia de tempo e usabilidade antes de qualquer compromisso financeiro.
              </p>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: "#64748B", lineHeight: 1.6 }}>
                <li>30 dias de uso completo</li>
                <li>Onboarding com a equipe</li>
                <li>Validação de relatórios DRE</li>
              </ul>
            </div>

            {/* CARD 2: LICENCIAMENTO DIRETO SAAS */}
            <div className="glass-card glass-card-accent print-card" style={{ padding: 20, borderRadius: 18, position: "relative", borderTop: "4px solid #B42C2C" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#B42C2C", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
                Recursos Próprios / Repasse
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 800, color: "#0F172A" }}>
                Modelo Direto (SaaS)
              </h3>
              <div style={{ fontSize: 26, fontWeight: 900, color: "#B42C2C", marginBottom: 4 }}>
                R$ 99,00 <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>/mês por CEI</span>
              </div>
              <div style={{ fontSize: 11, color: "#16A34A", fontWeight: 700, marginBottom: 10 }}>
                Adesão / Setup: R$ 0,00
              </div>
              <p style={{ fontSize: 12, color: "#475569", lineHeight: 1.5, marginBottom: 12 }}>
                Licenciamento mensal enxuto (R$ 1.188,00/ano por unidade) para acesso ilimitado de professores, coordenação e diretoria com suporte contínuo.
              </p>
              <div style={{ padding: 8, background: "#FEE2E2", borderRadius: 8, fontSize: 11, color: "#991B1B" }}>
                <strong>Análise de Hardware:</strong> Dispositivos diluídos representam cerca de <strong>~R$ 1,67 por aluno/ano</strong>.
              </div>
            </div>

            {/* CARD 3: PROJETO DE CAPTAÇÃO ESG */}
            <div className="glass-card print-card" style={{ padding: 20, borderRadius: 18, position: "relative", borderTop: "4px solid #EA580C" }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#C2410C", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
                Patrocínio Corporativo
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 800, color: "#0F172A" }}>
                Projeto ESG "Prateleira"
              </h3>
              <div style={{ fontSize: 26, fontWeight: 900, color: "#C2410C", marginBottom: 4 }}>
                R$ 5.000,00 <span style={{ fontSize: 12, fontWeight: 600, color: "#64748B" }}>/ano por CEI</span>
              </div>
              <div style={{ fontSize: 11, color: "#64748B", fontWeight: 600, marginBottom: 10 }}>
                Cota "Adote um CEI Conectado"
              </div>
              <p style={{ fontSize: 12, color: "#475569", lineHeight: 1.5, marginBottom: 10 }}>
                Orçamento global de implantação e infraestrutura para captação junto a investidores privados e parceiros corporativos.
              </p>
              <div style={{ fontSize: 11, color: "#C2410C", fontWeight: 700 }}>
                Cota de Redes (5-10 CEIs): R$ 25k a R$ 45k/ano
              </div>
            </div>
          </div>

          {/* TABELA DE COMPOSIÇÃO DO PROJETO ESG (R$ 5.000,00) */}
          <div className="glass-card print-card" style={{ padding: 20, borderRadius: 18, marginBottom: 20 }}>
            <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 800, color: "#B42C2C", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              🔍 Detalhamento Transparente da Cota ESG (R$ 5.000,00 / ano por CEI)
            </h4>

            <div className="esg-table-wrapper">
              <table className="esg-table" style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, textAlign: "left" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid #E2E8F0" }}>
                    <th style={{ padding: "8px 4px", color: "#64748B" }}>Item / Componente do Orçamento</th>
                    <th style={{ padding: "8px 4px", color: "#64748B" }}>Descrição e Escopo Tecnológico</th>
                    <th style={{ padding: "8px 4px", color: "#64748B", textAlign: "right" }}>Valor Unitário</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid #F1F5F9" }}>
                    <td style={{ padding: "10px 4px", fontWeight: 700, color: "#0F172A" }}>1. Licenciamento SaaS (12 Meses)</td>
                    <td style={{ padding: "10px 4px", color: "#475569" }}>Acesso ilimitado ao PWA, relatórios DRE automatizados e suporte.</td>
                    <td style={{ padding: "10px 4px", textAlign: "right", fontWeight: 700, color: "#B42C2C" }}>R$ 1.188,00</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid #F1F5F9" }}>
                    <td style={{ padding: "10px 4px", fontWeight: 700, color: "#0F172A" }}>2. Kit Hardware & Inclusão Digital</td>
                    <td style={{ padding: "10px 4px", color: "#475569" }}>Aquisição de celulares de entrada por turma (~7 a 8 aparelhos por CEI).</td>
                    <td style={{ padding: "10px 4px", textAlign: "right", fontWeight: 700, color: "#EA580C" }}>~R$ 3.150,00</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid #F1F5F9" }}>
                    <td style={{ padding: "10px 4px", fontWeight: 700, color: "#0F172A" }}>3. Capacitação & Implantação Presencial</td>
                    <td style={{ padding: "10px 4px", color: "#475569" }}>Treinamento pedagógico da equipe e acompanhamento técnico contínuo.</td>
                    <td style={{ padding: "10px 4px", textAlign: "right", fontWeight: 700, color: "#16A34A" }}>~R$ 662,00</td>
                  </tr>
                  <tr style={{ fontWeight: 800 }}>
                    <td style={{ padding: "12px 4px 4px 4px", color: "#0F172A", fontSize: 13 }}>TOTAL DA COTA ESG / CEI</td>
                    <td style={{ padding: "12px 4px 4px 4px", color: "#64748B", fontSize: 11 }}>Inclui Relatório Semestral de Impacto Social + Logo do Patrocinador no PWA</td>
                    <td style={{ padding: "12px 4px 4px 4px", textAlign: "right", color: "#16A34A", fontSize: 14 }}>R$ 5.000,00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* CALL TO ACTION FINAL */}
          <div className="cta-final-box print-card" style={{
            background: "#F8FAFC",
            borderRadius: 18,
            padding: 20,
            textAlign: "center",
            border: "2px solid #E2E8F0"
          }}>
            <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 900, color: "#0F172A" }}>
              Próximo Passo Ideal: Apresentação Rápida In Loco (15 min)
            </h3>
            <p style={{ margin: "0 0 12px", fontSize: 12, color: "#475569", maxWidth: 680, marginLeft: "auto", marginRight: "auto" }}>
              Sugerimos um breve encontro presencial com a <strong>Coordenação Pedagógica ou Diretoria de Unidade do BOMPAR</strong> para demonstrar o PWA em tempo real e alinhar o início do <strong>piloto gratuito de 30 dias</strong>.
            </p>

            <div className="cta-contact-mobile" style={{ display: "flex", justifyContent: "center", gap: 20, fontSize: 12, color: "#334155" }}>
              <span>📧 E-mail: <strong>contato@ottomatic.com.br</strong></span>
              <span>📱 WhatsApp Parceria: <strong>(11) 99973-1501</strong></span>
            </div>
          </div>

          <div style={{ fontSize: 11, textAlign: "right", color: "#94A3B8", borderTop: "1px dashed #E2E8F0", paddingTop: 10, marginTop: 12 }}>
            Página 3 de 3 — Proposta Comercial BOMPAR / Ottomatic Tech Labs
          </div>
        </div>

      </div>
    </div>
  );
}
