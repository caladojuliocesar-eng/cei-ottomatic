# 📌 CONTEXTO DE INÍCIO DA SESSÃO — CEI OTTO

> **Este repositório (`cei-ottomatic`) foi separado do `agenda-ottomatic` original para ser a versão ultra-enxuta e focada em Centros de Educação Infantil (CEIs Conveniados / ONGs).**

---

## 📑 O que já está anotado e salvo neste projeto:

1. **[`PROJETO CEI.md`](./PROJETO%20CEI.md)**:
   * **Plano de Negócios Executivo Completo**: Posicionamento para ONGs (sem licitação, 3 orçamentos, PIX da conta do convênio, NFS-e).
   * **Precificação Solopreneur**: R$ 99 a R$ 120/mês por unidade.
   * **Estratégia de Escala por Redes**: Foco na **UNAS (17 CEIs = ~R$ 1.870,00/mês MRR)**.
   * **Contorno de Objeções de Hardware**: Custo diluído (~R$ 1,67/aluno/ano) e campanhas de doação ESG.
   * **Roteiro de Validação (Go-to-Market)**: CEP 04156-040 (Sacomã / Jd. Clímax) -> UNAS (Piloto de 30 dias) -> Bairros Mistos (Saúde / Vila Mariana).
   * **Alerta do Modo Doação Patrocinada (ESG / Pro-Bono)**: Estratégia B2B2C de patrocínio empresarial ou uso como Showcase de autoridade da OttoMatic Tech Labs.

2. **[`README.md`](./README.md)**:
   * Manifesto do **Tripé Essencial do CEI OTTO**:
     - 👩‍🏫 Diário de Sala Ultra-Leve (Presença + Refeição + Sono + Foto)
     - ⭐ Assistente Estrelinha (IA de Relatórios da DRE/BNCC)
     - 👨‍👩‍👧 Mural & Agenda de Pais

3. **[`package.json`](./package.json)**:
   * Atualizado com `"name": "cei-ottomatic"`.

---

## 🗺️ Mapa de Arquitetura & Estrutura de Rotas Ativas (CEI OTTO)

```
cei-ottomatic/
├── 📄 CONTEXT.md                    # Este mapa e contexto da sessão
├── 📄 PROJETO CEI.md                # Plano de negócios executivo (ONGs / UNAS)
├── 📄 README.md                     # Manifesto e Stack do Produto
├── 📁 src/app/
│   ├── 📊 admin/                    # Painel Administrativo do CEI (Coordenadores/Diretoria)
│   │   ├── alunos/                  # Cadastro e fichas médicas dos alunos
│   │   ├── aprovacoes/              # Aprovação dos relatórios semestrais da IA Estrelinha
│   │   ├── atendimento/             # Atendimento / Chat direto com as famílias
│   │   ├── diario-classe/           # Visão consolidada do diário pedagógico
│   │   ├── eventos/                 # Calendário de eventos da unidade
│   │   ├── monitor/                 # Monitor de chamada e presença em tempo real
│   │   ├── mural/                   # Emissão de comunicados e avisos oficiais
│   │   ├── turmas/                  # Gestão de salas e enturmação
│   │   └── usuarios/                # Gestão de acessos (Professores, Pais, Admin)
│   ├── 👩‍🏫 professor/               # Diário de Sala Ultra-Leve (Professores)
│   │   ├── dashboard/               # Visão geral da turma
│   │   ├── momentos/                # Registro de fotos pedagógicas
│   │   ├── registro-turma/          # Registro rápido de rotina (alimentação, sono, fralda)
│   │   └── relatorios/              # Assistente Estrelinha ⭐ (Geração de relatórios DRE/BNCC)
│   ├── 👨‍👩‍👧 pais/                    # PWA de Acolhimento das Famílias
│   │   ├── agenda/                  # Acompanhamento diário da criança
│   │   ├── escola/                  # Dados do CEI, contatos e avisos
│   │   └── momentos/                # Mural de fotos das atividades
│   ├── 🌐 apresentacao/             # Landing page de vendas executiva para CEIs / ONGs
│   └── 🔐 login/                    # Autenticação (CPF / E-mail)
└── 📁 src/components/
    └── BottomNav.tsx                # Menu inferior mobile (Pais e Professores)
```

---

## 🧹 Status da Limpeza de Código Realizada:

1. **Limpeza de Rotas do Painel Admin (CONCLUÍDO ✅)**:
   * Removidas as pastas desnecessárias para CEIs: `src/app/admin/estoque`, `src/app/admin/financeiro`, `src/app/admin/proposta`.
   * Atualizado [`src/app/admin/layout.tsx`](file:///c:/OTTOMATIC%20HUB/03_LAB%20%28Testes%20&%20IA%20Studio%20Free%29/cei-ottomatic/src/app/admin/layout.tsx) com menu enxuto sem ruídos de escola privada.
   * Atualizado [`src/app/admin/page.tsx`](file:///c:/OTTOMATIC%20HUB/03_LAB%20%28Testes%20&%20IA%20Studio%20Free%29/cei-ottomatic/src/app/admin/page.tsx) removendo cards de cobrança/estoque.

2. **Limpeza do App dos Pais (CONCLUÍDO ✅)**:
   * Removida a pasta `src/app/pais/financeiro` (CEIs são 100% gratuitos para os pais via repasse público).
   * Atualizado [`src/components/BottomNav.tsx`](file:///c:/OTTOMATIC%20HUB/03_LAB%20%28Testes%20&%20IA%20Studio%20Free%29/cei-ottomatic/src/components/BottomNav.tsx) mantendo apenas as abas **Agenda**, **Fotos** e **Escola** para as famílias.

3. **Execução Local & Build (CONCLUÍDO ✅)**:
   * Dependências instaladas e servidor local pronto em `http://localhost:3000`.
   * Build compilado e validado com sucesso (páginas estáticas e dinâmicas geradas sem erros).

---
*Criado e mantido pela engenharia da OttoMatic Tech Labs.*
