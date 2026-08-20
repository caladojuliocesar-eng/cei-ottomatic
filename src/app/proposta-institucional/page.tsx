"use client";

import React from "react";

export default function PropostaInstitucionalPage() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="proposal-root" style={{ background: "#F8FAFC", color: "#0F172A", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>
      
      {/* GLOBAL CSS STYLES FOR SCREEN & PRINT */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');

        .proposal-root {
          font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        @media screen {
          .paper-sheet {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            box-shadow: 0 10px 30px -5px rgba(15, 23, 42, 0.06);
            border-radius: 12px;
          }
          .glass-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            box-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.04);
            transition: all 0.2s ease;
          }
          .glass-card:hover {
            box-shadow: 0 8px 20px -4px rgba(15, 23, 42, 0.08);
          }
          .page-divider {
            border-top: 1px dashed #CBD5E1;
            margin: 40px 0;
          }
        }

        @media screen and (max-width: 640px) {
          .document-wrapper {
            padding: 12px 10px 40px 10px !important;
          }
          .paper-sheet {
            padding: 20px 16px !important;
            border-radius: 8px !important;
          }
          .grid-3col {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .grid-2col {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .header-letterhead {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }

        /* PRINT / PDF FORMATTING (PAPEL TIMBRADO A4) */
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

          .proposal-root {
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

          .paper-sheet {
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            background: #FFFFFF !important;
          }

          .page-divider {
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
        }
      `}</style>

      {/* TOP FLOATING ACTION BAR (SUPER SÓBRIA E DISCRETA) */}
      <div className="no-print" style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #E2E8F0",
        padding: "10px 20px"
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#16A34A" }} />
            Documento Institucional de Parceria
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button
              onClick={handlePrint}
              style={{
                background: "#0F172A",
                color: "#FFFFFF",
                border: "none",
                padding: "8px 14px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 6 2 18 2 18 9"></polyline>
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                <rect x="6" y="14" width="12" height="8"></rect>
              </svg>
              <span>Imprimir / Salvar PDF</span>
            </button>

            <a
              href="https://wa.me/5511999731501?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20apresenta%C3%A7%C3%A3o%20r%C3%A1pida%20de%2015%20minutos%20para%20conversarmos%20sobre%20o%20piloto%20gratuito%20de%20digitaliza%C3%A7%C3%A3o%20nos%20nossos%20CEIs."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#16A34A",
                color: "#FFFFFF",
                padding: "8px 14px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 700,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 6
              }}
            >
              <span>💬 Contato WhatsApp</span>
            </a>
          </div>

        </div>
      </div>

      {/* DOCUMENT SHEET WRAPPER (ESTILO PAPEL TIMBRADO) */}
      <div className="document-wrapper" style={{ maxWidth: 920, margin: "24px auto 60px auto", padding: "0 16px" }}>
        
        <div className="paper-sheet" style={{ padding: "40px 48px" }}>
          
          {/* ========================================================================= */}
          {/* CABEÇALHO TIMBRADO INSTITUCIONAL */}
          {/* ========================================================================= */}
          <div className="header-letterhead" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: "2px solid #0F172A", paddingBottom: 16, marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: "0.04em", color: "#0F172A" }}>
                OTTOMATIC <span style={{ color: "#EA580C" }}>TECH LABS</span>
              </div>
              <div style={{ fontSize: 11, color: "#64748B", fontWeight: 600, marginTop: 2 }}>
                Soluções Inteligentes para Educação Infantil (Smart Tech Solutions)
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0F172A" }}>
                PROPOSTA DE ALIANÇA ESTRATÉGICA
              </div>
              <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>
                Ref: Digitalização Pedagógica de CEIs Conveniados | Agosto / 2026
              </div>
            </div>
          </div>

          {/* TÍTULO PRINCIPAL DO DOCUMENTO */}
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: "#0F172A", margin: "0 0 10px 0", lineHeight: 1.3, letterSpacing: "-0.01em" }}>
              Projeto Primeira Infância Conectada: Modernização Pedagógica e Eficiência Operacional
            </h1>
            <p style={{ fontSize: 14, color: "#475569", margin: 0, lineHeight: 1.6 }}>
              Documento formal de proposta para aliança institucional com foco em **risco orçamentário zero**, digitalização de procedimentos obrigatórios e valorização da equipe escolar.
            </p>
          </div>

          {/* ========================================================================= */}
          {/* PARTE 1: A PARCERIA ESTRATÉGICA & A LOGICA DA ADOÇÃO */}
          {/* ========================================================================= */}
          <div className="print-page" style={{ marginBottom: 36 }}>
            
            <div style={{ borderBottom: "1px solid #E2E8F0", paddingBottom: 8, marginBottom: 20 }}>
              <span style={{ fontSize: 11, fontWeight: 900, color: "#0284C7", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                PARTE 1 — VISÃO EXECUTIVA & ESTRATÉGIA DE PARCERIA
              </span>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", margin: "4px 0 0" }}>
                1. O Conceito, a Filosofia e a Engenharia de Adoção
              </h2>
            </div>

            {/* SEÇÃO 1.1: FILOSOFIA DE PRODUTO */}
            <div className="glass-card" style={{ padding: 20, borderRadius: 12, marginBottom: 24, background: "#F8FAFC", borderLeft: "4px solid #0284C7" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 800, color: "#0284C7" }}>
                1.1. Filosofia de Desenvolvimento (Pensada para Creches Conveniadas)
              </h3>
              <p style={{ fontSize: 13, color: "#334155", lineHeight: 1.6, margin: 0 }}>
                Enquanto as soluções tradicionais de mercado foram desenhadas para a dinâmica comercial e mensalidades de escolas privadas, a plataforma <strong>OttoMatic foi projetada sob medida para a rotina operacional das creches conveniadas e ONGs</strong>.
              </p>

              <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
                <div style={{ background: "#FFFFFF", padding: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}>
                  <strong style={{ fontSize: 12, color: "#0F172A", display: "block", marginBottom: 4 }}>
                    Foco na Produtividade Docente
                  </strong>
                  <span style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5 }}>
                    Elimina a escrita diária à mão em cadernos e a sobrecarga de digitação pedagógica na véspera de entrega dos pareceres oficiais.
                  </span>
                </div>

                <div style={{ background: "#FFFFFF", padding: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}>
                  <strong style={{ fontSize: 12, color: "#0F172A", display: "block", marginBottom: 4 }}>
                    Tecnologia Ultraleve (PWA)
                  </strong>
                  <span style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5 }}>
                    Funciona no navegador em tablets ou celulares da sala de aula, sem ocupação de memória interna e sem exigir aparelhos topo de linha.
                  </span>
                </div>
              </div>
            </div>

            {/* SEÇÃO 1.2: A LÓGICA DOS 3 PASSOS E O PORQUÊ DE CADA UM */}
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "#0F172A", margin: "0 0 6px" }}>
                1.2. A Lógica Sequencial de Adoção (O Porquê de Cada Passo)
              </h3>
              <p style={{ fontSize: 13, color: "#64748B", margin: "0 0 16px" }}>
                Entendemos que uma ONG exige segurança institucional e respaldo técnico. Por isso, a adoção segue uma esteira lógica sem atropelos:
              </p>

              <div className="grid-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                
                {/* PASSO 1: O PILOTO DE VALIDAÇÃO */}
                <div className="glass-card" style={{ padding: 18, borderRadius: 12, borderTop: "4px solid #9333EA" }}>
                  <div style={{ fontSize: 11, fontWeight: 900, color: "#7E22CE", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
                    PASSO 1 — O GATILHO OBRIGATÓRIO
                  </div>
                  <h4 style={{ margin: "0 0 6px", fontSize: 14, fontWeight: 800, color: "#0F172A" }}>
                    Piloto de Validação (30 Dias)
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: "#475569", lineHeight: 1.5 }}>
                    <strong>Por que o Piloto Primeiro?</strong> Nenhuma Carta de Intenção deve ser assinada sem que a equipe do chão de sala (professoras e coordenação) comprove, na prática, que a ferramenta aliviou a rotina diária. O Piloto é o pré-requisito técnico indispensável.
                  </p>
                </div>

                {/* PASSO 2: A CARTA DE INTENÇÃO */}
                <div className="glass-card" style={{ padding: 18, borderRadius: 12, borderTop: "4px solid #0284C7" }}>
                  <div style={{ fontSize: 11, fontWeight: 900, color: "#0369A1", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
                    PASSO 2 — A CHANCELA FORMAL
                  </div>
                  <h4 style={{ margin: "0 0 6px", fontSize: 14, fontWeight: 800, color: "#0F172A" }}>
                    Carta de Intenção (MOU)
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: "#475569", lineHeight: 1.5 }}>
                    <strong>Por que a Carta em seguida?</strong> Fundos e empresas investidoras não financiam ideias abstratas. A Carta de Intenção é o documento oficial que a ONG utiliza para demonstrar ao mercado que o projeto foi validado e está aprovado para expansão na rede.
                  </p>
                </div>

                {/* PASSO 3: A CAPTAÇÃO ESG */}
                <div className="glass-card" style={{ padding: 18, borderRadius: 12, borderTop: "4px solid #EA580C" }}>
                  <div style={{ fontSize: 11, fontWeight: 900, color: "#C2410C", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
                    PASSO 3 — O INVESTIMENTO SOCIAL
                  </div>
                  <h4 style={{ margin: "0 0 6px", fontSize: 14, fontWeight: 800, color: "#0F172A" }}>
                    Captação Conjunta ESG
                  </h4>
                  <p style={{ margin: 0, fontSize: 12, color: "#475569", lineHeight: 1.5 }}>
                    <strong>Por que a Captação ESG?</strong> Transformamos a ONG de "compradora que gasta orçamento" em "protagonista de um projeto de Inclusão Digital na Primeira Infância", atraindo investimento corporativo direto para viabilizar as licenças e os aparelhos.
                  </p>
                </div>

              </div>
            </div>

            {/* SEÇÃO 1.3: GARANTIA DE RISCO ORÇAMENTÁRIO ZERO */}
            <div style={{ padding: "16px 20px", borderRadius: 10, background: "#F1F5F9", border: "1px solid #CBD5E1" }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>
                🛡️ Compromisso de Risco Orçamentário Zero para a Mantenedora
              </div>
              <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.5 }}>
                A implementação do projeto não interfere nas verbas de repasse público municipal nem exige aportes do caixa da ONG. Toda a arquitetura foi planejada para ser viabilizada por meio de parcerias de investimento social privado.
              </div>
            </div>

          </div>

          <div className="page-divider" />

          {/* ========================================================================= */}
          {/* PARTE 2: A FERRAMENTA NA PRÁTICA E IMPACTO PEDAGÓGICO */}
          {/* ========================================================================= */}
          <div className="print-page" style={{ marginBottom: 36 }}>
            
            <div style={{ borderBottom: "1px solid #E2E8F0", paddingBottom: 8, marginBottom: 20 }}>
              <span style={{ fontSize: 11, fontWeight: 900, color: "#EA580C", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                PARTE 2 — OPERAÇÃO & IMPACTO PEDAGÓGICO
              </span>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", margin: "4px 0 0" }}>
                2. Digitalização dos Procedimentos Obrigatórios e Cumprimento de Normas
              </h2>
            </div>

            <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.6, marginBottom: 20 }}>
              Esta seção detalha o impacto prático para a <strong>Coordenação Pedagógica e Corpo Docente</strong>, demonstrando como a plataforma substitui os procedimentos manuais em papel e assegura conformidade com as normas oficiais.
            </p>

            {/* PILARES OPERACIONAIS */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
              
              {/* PILAR 1: DIÁRIO DE CLASSE DIGITAL */}
              <div className="glass-card" style={{ padding: 18, borderRadius: 12, borderLeft: "4px solid #0284C7" }}>
                <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 800, color: "#0284C7" }}>
                  2.1. Diário de Classe Digital Oficial (Fim do Papel)
                </h3>
                <p style={{ margin: "0 0 10px", fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                  Registro de chamada, frequência e rotina diária de sala em segundos pelo tablet ou celular da sala. Elimina cadernos rasurados, fichas soltas e riscos de perda de histórico oficial.
                </p>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12, color: "#0F172A", fontWeight: 700 }}>
                  <span>✓ Registro por voz ou cliques rápidos</span>
                  <span>✓ Histórico centralizado por turma</span>
                  <span>✓ Zero retrabalho no fim do turno</span>
                </div>
              </div>

              {/* PILAR 2: RELATÓRIOS DRE / SME-SP / BNCC */}
              <div className="glass-card" style={{ padding: 18, borderRadius: 12, borderLeft: "4px solid #EA580C" }}>
                <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 800, color: "#C2410C" }}>
                  2.2. Relatórios de Desenvolvimento Infantil (Normas Governamentais DRE/SME)
                </h3>
                <p style={{ margin: "0 0 10px", fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                  O sistema cruza os registros do período e compila automaticamente o rascunho dos pareceres descritivos individuais de evolução da criança, economizando <strong>até 80% do tempo de digitação da professora</strong>.
                </p>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12, color: "#0F172A", fontWeight: 700 }}>
                  <span>✓ Padronização oficial DRE / SME</span>
                  <span>✓ Homologação ágil pela Coordenação</span>
                  <span>✓ Entrega nos prazos sem maratonas</span>
                </div>
              </div>

              {/* PILAR 3: AUDITORIA E FISCALIZAÇÃO */}
              <div className="glass-card" style={{ padding: 18, borderRadius: 12, borderLeft: "4px solid #16A34A" }}>
                <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 800, color: "#15803D" }}>
                  2.3. Prontidão para Fiscalização & Auditoria Institucional
                </h3>
                <p style={{ margin: "0 0 10px", fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                  Todos os diários e relatórios armazenados em nuvem de forma auditável e segura, garantindo prontidão para visitas de Supervisores de Ensino da DRE ou auditorias da mantenedora.
                </p>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12, color: "#0F172A", fontWeight: 700 }}>
                  <span>✓ Arquivo permanente e seguro</span>
                  <span>✓ Acesso centralizado da diretoria</span>
                  <span>✓ Conformidade com a LGPD</span>
                </div>
              </div>

              {/* PILAR 4: BÔNUS SECUNDÁRIO (AGENDA DE FAMÍLIAS) */}
              <div style={{ padding: 14, borderRadius: 10, background: "#F0F9FF", border: "1px solid #BAE6FD" }}>
                <strong style={{ fontSize: 13, color: "#0369A1", display: "block", marginBottom: 2 }}>
                  Módulo Bônus: Agenda Digital & Comunicação com as Famílias (Sem Custo Extra)
                </strong>
                <span style={{ fontSize: 12, color: "#334155", lineHeight: 1.4 }}>
                  Opção de ativar a comunicação pontual com os pais no celular, substituindo o tradicional caderno de papel comprado pelas famílias sem cobrança adicional.
                </span>
              </div>

            </div>

            {/* TABELA COMPARATIVA DE ECONOMIA DE TEMPO */}
            <div style={{ padding: 18, borderRadius: 12, background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
              <h4 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 800, color: "#0F172A", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                📊 Comparativo Diário por Sala de Aula (CEI)
              </h4>
              
              <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div style={{ padding: 12, borderRadius: 8, background: "#FEF2F2", border: "1px solid #FCA5A5" }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#DC2626", marginBottom: 2 }}>Modelo Tradicional (Caderno à Caneta)</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: "#991B1B" }}>~90 min / dia por sala</div>
                  <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>Escrita diária manual + digitação exaustiva de relatórios.</div>
                </div>

                <div style={{ padding: 12, borderRadius: 8, background: "#F0FDF4", border: "1px solid #86EFAC" }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#16A34A", marginBottom: 2 }}>Com Plataforma Ottomatic PWA</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: "#15803D" }}>~15 min / dia por sala</div>
                  <div style={{ fontSize: 11, color: "#64748B", marginTop: 4 }}>Registros em 1 toque + compilação automática em PDF.</div>
                </div>
              </div>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* FECHAMENTO FORMAL / PRÓXIMO PASSO */}
          {/* ========================================================================= */}
          <div style={{
            marginTop: 36,
            paddingTop: 20,
            borderTop: "2px solid #0F172A",
            textAlign: "center"
          }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#0284C7", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
              PRÓXIMO PASSO RECOMENDADO
            </div>
            <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 900, color: "#0F172A" }}>
              Agendamento de Apresentação Técnica & Início do Piloto (15 min)
            </h3>
            <p style={{ margin: "0 0 14px", fontSize: 12, color: "#475569", maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>
              Sugerimos um breve encontro presencial ou online com a **Diretoria de Projetos e a Coordenação Pedagógica** para alinhamento dos detalhes operacionais e início do **piloto gratuito de 30 dias**.
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: 24, fontSize: 12, color: "#334155", flexWrap: "wrap", fontWeight: 600 }}>
              <span>📧 E-mail: <strong>contato@ottomatic.com.br</strong></span>
              <span>📱 WhatsApp Parcerias: <strong>(11) 99973-1501</strong></span>
            </div>
          </div>

        </div>

        <div style={{ fontSize: 11, textAlign: "center", color: "#94A3B8", marginTop: 20 }}>
          OttoMatic Tech Labs © 2026 — Todos os direitos reservados.
        </div>

      </div>
    </div>
  );
}
