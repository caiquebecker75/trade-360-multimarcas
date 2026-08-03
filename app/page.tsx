"use client";

import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Boxes,
  BrainCircuit,
  Building2,
  CalendarDays,
  Check,
  ChevronRight,
  CircleDollarSign,
  Database,
  Factory,
  Globe2,
  Layers3,
  Link2,
  LockKeyhole,
  Menu,
  Network,
  PackageCheck,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Store,
  Target,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Capability = {
  id: string;
  label: string;
  title: string;
  description: string;
  modules: string;
  icon: LucideIcon;
};

const capabilities: Capability[] = [
  {
    id: "foundation",
    label: "Fundação",
    title: "Governança sem perder flexibilidade",
    description:
      "Organizações, marcas, equipes, territórios, moedas, calendários, acesso, workflow, auditoria e configuração por tenant.",
    modules: "M01 · M02 · M17 · M20 · M21 · M22",
    icon: Settings2,
  },
  {
    id: "planning",
    label: "Planejamento",
    title: "Plano, verba e objetivo na mesma trilha",
    description:
      "Metas, calendário, JBP, cenários, budget e fundos versionados por cliente, canal, categoria e marca.",
    modules: "M04 · M05",
    icon: Target,
  },
  {
    id: "promotion",
    label: "Promoções",
    title: "Promoção do desenho ao pós-evento",
    description:
      "Mecânica, baseline, uplift, custo, margem, conflito, aprovação, readiness e otimização futura.",
    modules: "M06 · M07",
    icon: Zap,
  },
  {
    id: "field",
    label: "Execução",
    title: "Campo que fecha problemas",
    description:
      "Rotas, visitas offline, tarefas, fotos, ocorrências, Perfect Store, materiais e ações corretivas.",
    modules: "M08 · M09 · M16",
    icon: Store,
  },
  {
    id: "commercial",
    label: "Comercial",
    title: "Venda e abastecimento reconciliados",
    description:
      "Sell-in, sell-out, estoque, disponibilidade, demanda, logística e venda secundária de distribuidores.",
    modules: "M10 · M11 · M12",
    icon: ShoppingCart,
  },
  {
    id: "finance",
    label: "Financeiro",
    title: "Fechamento financeiro auditável",
    description:
      "Claims, deduções, accrual, evidência, matching, disputa, settlement e conciliação com o ERP.",
    modules: "M13",
    icon: CircleDollarSign,
  },
  {
    id: "digital",
    label: "Digital",
    title: "Trade realmente omnichannel",
    description:
      "Conteúdo, listagem, preço, disponibilidade, busca, buy box, retail media e atribuição.",
    modules: "M14 · M15",
    icon: Globe2,
  },
  {
    id: "intelligence",
    label: "Inteligência",
    title: "Decisão e aprendizagem contínua",
    description:
      "Métricas versionadas, alertas, experimentação, forecast, anomalias, visão computacional e RAG governado.",
    modules: "M18 · M19",
    icon: BrainCircuit,
  },
];

const challenges = [
  ["01", "Processos fragmentados", "Planilhas, mensagens, reuniões e sistemas sem uma memória comum."],
  ["02", "Verba sem trilha completa", "Aprovado, reservado, realizado e pago se confundem."],
  ["03", "Campo desconectado", "A evidência chega, mas a exceção nem sempre fecha."],
  ["04", "KPIs incompatíveis", "O mesmo indicador conta histórias diferentes entre marcas."],
  ["05", "Colaboração com risco", "Parceiros precisam colaborar sem misturar dados privados."],
];

const translations = [
  ["Plano", "objetivo, hipótese, público, meta e responsável"],
  ["Verba", "aprovado, reservado, comprometido, realizado e pago"],
  ["Ação", "mecânica, período, loja, produto e investimento"],
  ["Visita", "tarefa, evidência, ocorrência, correção e aceite"],
  ["Resultado", "sell-out, margem, disponibilidade e incrementalidade"],
  ["Próximo passo", "aprendizado, recomendação e decisão com owner"],
];

const weeks = [
  ["01", "Alinhar", "Problema, público, processo, linguagem, dados e limites.", "Escopo aprovado"],
  ["02", "Provar o fluxo", "Planejar, aprovar, executar e registrar evidência.", "Protótipo testável"],
  ["03", "Conectar", "Dados-piloto, permissões, histórico e métricas iniciais.", "Jornada integrada"],
  ["04", "Validar", "Usuários, riscos, decisão de continuidade e backlog.", "Próxima onda"],
];

const phases = [
  ["0–30", "Mobilização", "Arquitetura, jornada piloto e critérios de saída."],
  ["31–90", "Fundação", "Governança, identidade, dados mestres e primeiras integrações."],
  ["91–180", "Execução", "Promoção, campo, sell-out, estoque e fechamento do ciclo."],
  ["181–365", "Escala", "Novas marcas, parceiros, canais, países e automação."],
  ["Contínuo", "Otimização", "Experimentos, recomendações e aprendizado operacional."],
];

const agendaItems = [
  ["09:00", "09:15", "Abertura e objetivos", "O que precisamos decidir ao final do encontro."],
  ["09:15", "09:40", "Contexto e desafios", "Onde a operação multimarcas perde velocidade, controle e memória."],
  ["09:40", "10:25", "Funcionalidades da Lab2Win", "Jornadas, módulos e prioridades do sistema."],
  ["10:25", "10:35", "Pausa", "Dez minutos para respirar e reorganizar perguntas."],
  ["10:35", "11:05", "Integrações e dados", "Sistemas, fontes autoritativas, acessos e qualidade."],
  ["11:05", "11:30", "Financeiro e modelo de negócio", "Investimento, custos, receita, caixa e governança."],
  ["11:30", "11:50", "Abertura da empresa Lab2Win", "Sócios, estrutura jurídica, marca, propriedade intelectual e próximos atos."],
  ["11:50", "12:00", "Decisões e próximos passos", "Responsáveis, pendências e plano de continuidade."],
];

const decisions = [
  "Qual jornada será o piloto?",
  "Quem patrocina e quem decide?",
  "Quais dados e sistemas entram primeiro?",
  "Qual capacidade de equipe está disponível?",
  "O que será construído, comprado ou integrado?",
  "Qual é o orçamento inicial e o modelo de receita?",
  "Quem conduzirá a abertura formal da Lab2Win?",
  "O que provará que a primeira onda funcionou?",
];

const navItems = [
  ["Agenda", "#inicio"],
  ["Desafios", "#visao"],
  ["Funcionalidades", "#produto"],
  ["Integrações", "#integracoes"],
  ["Negócio", "#negocio"],
  ["Roadmap", "#roadmap"],
];

export default function Home() {
  const [activeCapability, setActiveCapability] = useState("foundation");
  const [checked, setChecked] = useState<boolean[]>(Array(decisions.length).fill(false));
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const capability = useMemo(
    () => capabilities.find((item) => item.id === activeCapability) ?? capabilities[0],
    [activeCapability],
  );
  const ActiveCapabilityIcon = capability.icon;

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("trade-platform-decisions") || "[]");
      if (Array.isArray(stored) && stored.length === decisions.length) setChecked(stored);
    } catch {}

    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleDecision = (index: number) => {
    setChecked((current) => {
      const next = current.map((value, itemIndex) => (itemIndex === index ? !value : value));
      try {
        localStorage.setItem("trade-platform-decisions", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const completed = checked.filter(Boolean).length;

  return (
    <main>
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Início">
          <span>LAB2</span>
          <b>WIN</b>
        </a>
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Navegação principal">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#decisoes" onClick={() => setMenuOpen(false)}>
            Começar
          </a>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero theme-black" id="inicio">
        <div className="hero-grid">
          <div className="hero-copy" data-reveal>
            <p className="kicker">Agenda estratégica · 09:00–12:00</p>
            <h1>
              Lab2Win.
              <span> Trade conectado de ponta a ponta.</span>
            </h1>
            <p className="hero-lead">
              Três horas para alinhar o problema, explorar o produto, dimensionar integrações e sair
              com decisões sobre o negócio e a abertura da empresa.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#visao">
                Começar pelo contexto <ArrowDown />
              </a>
              <a className="button ghost" href="#negocio">
                Financeiro e empresa <ArrowRight />
              </a>
            </div>
          </div>
          <div className="agenda-board" data-reveal aria-label="Agenda da reunião das 09:00 às 12:00">
            <div className="agenda-head">
              <div>
                <span>AGENDA DO ENCONTRO</span>
                <strong>09:00 → 12:00</strong>
              </div>
              <b>3H</b>
            </div>
            <div className="agenda-list">
              {agendaItems.map(([start, end, title, copy], index) => (
                <article key={`${start}-${title}`} className={title === "Pausa" ? "break" : ""}>
                  <div className="agenda-time"><strong>{start}</strong><span>{end}</span></div>
                  <i />
                  <div><strong>{title}</strong><span>{copy}</span></div>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </article>
              ))}
            </div>
            <div className="agenda-outcome"><Check /><span>Saída esperada</span><strong>decisões, responsáveis e próxima onda</strong></div>
          </div>
        </div>
        <div className="hero-marquee" aria-hidden="true">
          <span>DESAFIOS</span><b>→</b><span>PRODUTO</span><b>→</b><span>INTEGRAÇÕES</span><b>→</b>
          <span>RESULTADO</span><b>→</b><span>APRENDIZAGEM</span>
        </div>
      </section>

      <section className="context theme-paper" id="visao">
        <div className="section-shell context-grid">
          <div className="context-intro" data-reveal>
            <span className="section-number">01 / CONTEXTO</span>
            <h2>Trade acontece entre áreas, empresas e sistemas que não nasceram conectados.</h2>
          </div>
          <div className="editorial-note" data-reveal>
            <p className="dropcap">
              A plataforma não nasce para substituir tudo. Ela cria a camada de coordenação que hoje
              depende de planilhas, mensagens, reuniões e reconciliação manual.
            </p>
            <ul className="arrow-list">
              <li>Marcas, unidades e canais operam ritmos diferentes.</li>
              <li>Dados dependem de ERP, CRM, varejo, distribuidores e parceiros.</li>
              <li>A verdade está espalhada e chega tarde para a decisão.</li>
            </ul>
          </div>
        </div>
        <div className="fragment-strip">
          {[
            [CalendarDays, "Planejamento", "Metas, calendário e hipóteses"],
            [CircleDollarSign, "Investimento", "Verba, promoção e aprovação"],
            [Store, "Execução", "Campo, loja e evidência"],
            [BarChart3, "Resultado", "Sell-out, margem e aprendizado"],
          ].map(([Icon, title, copy], index) => {
            const ItemIcon = Icon as LucideIcon;
            return (
              <article key={String(title)} data-reveal style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}>
                <ItemIcon />
                <strong>{String(title)}</strong>
                <span>{String(copy)}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="challenge theme-purple">
        <div className="section-shell">
          <div className="split-heading" data-reveal>
            <div>
              <span className="section-number">02 / DESAFIOS</span>
              <h2>Crescer entre marcas e clientes aumenta a complexidade mais rápido que a equipe.</h2>
            </div>
            <p>
              A plataforma precisa padronizar o método sem engessar a operação — flexibilidade na borda,
              controle no núcleo.
            </p>
          </div>
          <div className="challenge-list">
            {challenges.map(([number, title, copy]) => (
              <article key={number} data-reveal>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <ChevronRight />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="loop theme-grid">
        <div className="section-shell">
          <div className="loop-title" data-reveal>
            <span className="section-number">03 / VISÃO DO PRODUTO</span>
            <h2>Um ciclo fechado.<br />Uma memória compartilhada.</h2>
            <p>
              Cada iniciativa carrega objetivo, hipótese, verba, aprovação, abastecimento, tarefa,
              evidência, venda, liquidação e aprendizado.
            </p>
          </div>
          <div className="loop-track" data-reveal>
            {[
              [Target, "Estratégia", "Objetivos, planos e metas"],
              [CircleDollarSign, "Investimento", "Budget, promoção e aprovação"],
              [Store, "Execução", "Supply, campo e loja"],
              [BarChart3, "Resultado", "Sell-out e pós-evento"],
              [BrainCircuit, "Aprendizagem", "Corrigir e reaplicar"],
            ].map(([Icon, title, copy], index) => {
              const ItemIcon = Icon as LucideIcon;
              return (
                <article key={String(title)}>
                  <div className="loop-node"><ItemIcon /></div>
                  <small>0{index + 1}</small>
                  <strong>{String(title)}</strong>
                  <span>{String(copy)}</span>
                </article>
              );
            })}
          </div>
          <div className="truth-band" data-reveal>
            <ShieldCheck />
            <p><b>Promessa real:</b> mais disciplina, rastreabilidade e velocidade de aprendizagem — não uma garantia automática de crescimento.</p>
          </div>
        </div>
      </section>

      <section className="ecosystem theme-mint">
        <div className="section-shell">
          <div className="ecosystem-heading" data-reveal>
            <span className="section-number">04 / ECOSSISTEMA</span>
            <h2>Cada empresa mantém sua verdade.</h2>
            <p>E compartilha somente o que foi autorizado.</p>
          </div>
          <div className="ecosystem-board">
            <div className="ecosystem-core" data-reveal>
              <Network />
              <strong>Plataforma<br />multimarcas</strong>
              <span>Identidade · regras · dados · auditoria</span>
            </div>
            {[
              [Factory, "Fabricantes", "Trade, Brand, KAM, RGM, Supply e Finanças"],
              [PackageCheck, "Distribuidores", "Território, DMS, estoque e prestação de contas"],
              [Store, "Varejistas", "Loja, catálogo, preço, sell-out e retail media"],
              [Users, "Agências e campo", "Promotores, supervisores e parceiros"],
            ].map(([Icon, title, copy], index) => {
              const ItemIcon = Icon as LucideIcon;
              return (
                <article className={`ecosystem-card card-${index + 1}`} key={String(title)} data-reveal>
                  <ItemIcon />
                  <strong>{String(title)}</strong>
                  <span>{String(copy)}</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="language theme-split">
        <div className="language-principle" data-reveal>
          <span className="section-number">05 / LINGUAGEM</span>
          <h2>O usuário não precisa falar “tecnologia” para operar com precisão.</h2>
          <p>
            Na experiência do produto usamos ações claras e familiares. Nos bastidores, contratos,
            identificadores e integrações seguem padrões técnicos consistentes.
          </p>
          <div className="language-tags"><span>Português no negócio</span><span>English in code</span></div>
        </div>
        <div className="translation-panel">
          <p className="translation-eyebrow">Vocabulário que orienta a ação</p>
          {translations.map(([term, ready]) => (
            <article key={term} data-reveal>
              <strong>{term}</strong>
              <ArrowRight />
              <span>{ready}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="product theme-black" id="produto">
        <div className="section-shell">
          <div className="product-heading" data-reveal>
            <div>
              <span className="section-number">06 / FUNCIONALIDADES</span>
              <h2>22 módulos.<br /><em>Ativação progressiva.</em></h2>
            </div>
            <p>
              O produto cresce por capacidades ativadas conforme a maturidade — evitando um monólito
              impossível de adotar.
            </p>
          </div>
          <div className="capability-explorer">
            <div className="capability-tabs" role="tablist" aria-label="Grupos de funcionalidades">
              {capabilities.map((item) => {
                const Icon = item.icon;
                const active = item.id === activeCapability;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={active ? "active" : ""}
                    onClick={() => setActiveCapability(item.id)}
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="capability-detail" role="tabpanel" key={capability.id}>
              <span className="detail-index">CAPACIDADE ATIVA</span>
              <ActiveCapabilityIcon />
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <strong>{capability.modules}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="integrations theme-blueprint" id="integracoes">
        <div className="section-shell integration-shell">
          <div className="integration-copy" data-reveal>
            <span className="section-number">07 / DADOS E INTEGRAÇÕES</span>
            <h2>Conectar a operação sem duplicar a verdade.</h2>
            <p>
              Cada domínio mantém sua fonte autoritativa. A plataforma reconcilia identidades, qualidade
              e contexto para transformar passagem de dados em continuidade operacional.
            </p>
            <div className="integration-rule"><LockKeyhole /> Integração não significa acesso irrestrito.</div>
          </div>
          <div className="integration-map" data-reveal>
            {["ERP / Financeiro", "CRM / Clientes", "MDM / PIM / DAM", "POS / DMS", "WMS / TMS / S&OP", "E-commerce / RMN"].map((item, index) => (
              <span key={item} className={`source source-${index + 1}`}><Link2 />{item}</span>
            ))}
            <div className="data-hub"><Database /><strong>Data & Integration Hub</strong><small>contratos · qualidade · eventos · lineage</small></div>
          </div>
        </div>
      </section>

      <section className="venture theme-venture" id="negocio">
        <div className="section-shell">
          <div className="venture-heading" data-reveal>
            <span className="section-number">08 / NEGÓCIO & EMPRESA</span>
            <h2>O produto precisa nascer junto com um negócio financeiramente sustentável.</h2>
            <p>
              A conversa separa duas decisões que se influenciam: como financiar e monetizar a
              plataforma — e como formalizar a empresa Lab2Win para operar com segurança.
            </p>
          </div>
          <div className="venture-grid">
            <article className="finance-panel" data-reveal>
              <div className="venture-panel-head">
                <span>11:05 → 11:30</span>
                <CircleDollarSign />
              </div>
              <h3>Financeiro e modelo de negócio</h3>
              <p>Transformar ambição em uma tese econômica que possa ser acompanhada.</p>
              <ul>
                <li><strong>Investimento inicial</strong><span>Produto, tecnologia, jurídico, vendas e operação.</span></li>
                <li><strong>Estrutura de custos</strong><span>Equipe, infraestrutura, integrações, suporte e aquisição.</span></li>
                <li><strong>Receita e preço</strong><span>Assinatura, implantação, módulos, uso e serviços.</span></li>
                <li><strong>Caixa e runway</strong><span>Marcos de financiamento, cenários e limites de risco.</span></li>
                <li><strong>Governança financeira</strong><span>Orçamento, alçadas, prestação de contas e indicadores.</span></li>
              </ul>
              <div className="panel-output"><Check /> Saída: envelope, premissas e responsáveis</div>
            </article>
            <article className="company-panel" data-reveal>
              <div className="venture-panel-head">
                <span>11:30 → 11:50</span>
                <Building2 />
              </div>
              <h3>Abertura da empresa Lab2Win</h3>
              <p>Organizar as decisões societárias e operacionais antes da formalização.</p>
              <ul>
                <li><strong>Sócios e participação</strong><span>Papéis, dedicação, vesting, decisões e saída.</span></li>
                <li><strong>Estrutura jurídica</strong><span>Tipo societário, CNAEs, regime tributário e endereço.</span></li>
                <li><strong>Marca e propriedade intelectual</strong><span>Nome Lab2Win, código, dados, contratos e cessões.</span></li>
                <li><strong>Operação formal</strong><span>Contabilidade, conta bancária, emissão e assinaturas.</span></li>
                <li><strong>Risco e conformidade</strong><span>LGPD, termos, segurança, responsabilidades e seguros.</span></li>
              </ul>
              <div className="panel-output"><Check /> Saída: checklist de abertura e próximos atos</div>
            </article>
          </div>
          <p className="venture-note" data-reveal>
            Este bloco organiza a discussão executiva. A formalização jurídica, tributária e contábil
            deverá ser validada com profissionais habilitados.
          </p>
        </div>
      </section>

      <section className="method theme-paper" id="metodo">
        <div className="section-shell">
          <div className="method-heading" data-reveal>
            <span className="section-number">09 / METODOLOGIA</span>
            <h2>Construir uma jornada real.<br />Provar o valor.<br /><em>Só então ampliar.</em></h2>
          </div>
          <div className="method-steps">
            {[
              ["Descobrir", "Processos, métricas, dados, integrações e riscos."],
              ["Modelar", "Vocabulário, regras, estados, autoridades e métricas."],
              ["Prototipar", "Fluxos críticos com linguagem simples e familiar."],
              ["Construir", "Fatias completas: interface, regra, dado, observabilidade e segurança."],
              ["Validar", "Usuário, evidência, aceite, risco e benefício."],
              ["Operar", "Aprender, corrigir e decidir a próxima expansão."],
            ].map(([title, copy], index) => (
              <article key={title} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
                <b>{index < 2 ? "DECISÃO" : index < 4 ? "EVIDÊNCIA" : "ESCALA"}</b>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wave theme-acid">
        <div className="section-shell">
          <div className="wave-heading" data-reveal>
            <span className="section-number">10 / PRIMEIRA ONDA</span>
            <h2>Quatro semanas para reduzir incerteza — não para fingir que o produto inteiro está pronto.</h2>
          </div>
          <div className="week-grid">
            {weeks.map(([number, title, copy, output]) => (
              <article key={number} data-reveal>
                <span>SEMANA {number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <strong><Check /> {output}</strong>
              </article>
            ))}
          </div>
          <div className="scope-contrast">
            <div data-reveal>
              <strong>O que cabe</strong>
              <p>Contexto, arquitetura, vocabulário, jornada prioritária, protótipo, dados-piloto, riscos e roadmap.</p>
            </div>
            <div data-reveal>
              <strong>O que não cabe</strong>
              <p>22 módulos em produção, todas as integrações homologadas, escala nacional e IA confiável sem histórico.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="roadmap theme-black" id="roadmap">
        <div className="section-shell">
          <div className="roadmap-heading" data-reveal>
            <span className="section-number">11 / ROADMAP</span>
            <h2>Cada fase fecha um problema maior sem antecipar complexidade.</h2>
          </div>
          <div className="roadmap-track">
            {phases.map(([period, title, copy], index) => (
              <article key={period} data-reveal>
                <div className="phase-marker"><span>{index + 1}</span></div>
                <small>{period} DIAS</small>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <p className="roadmap-caption">Referência técnica completa: Sprint 0 + 24 sprints quinzenais.</p>
        </div>
      </section>

      <section className="team theme-editorial" id="equipe">
        <div className="team-number" data-reveal>
          <span>CAPACIDADE DE REFERÊNCIA</span>
          <strong>28–38</strong>
          <p>profissionais para sustentar o roadmap de 50 semanas com três squads em paralelo.</p>
          <small>Referência de capacidade, não promessa fixa.</small>
        </div>
        <div className="team-model">
          <div className="team-title" data-reveal>
            <span className="section-number">12 / EQUIPE</span>
            <h2>Três squads de produto. Capacidades transversais compartilhadas.</h2>
          </div>
          {[
            [Target, "Squad Planejamento & Investimento", "Planos, JBP, budget, promoções e comercial."],
            [Store, "Squad Execução & Parceiros", "Mobile, campo, Perfect Store, POSM e parceiros B2B."],
            [BarChart3, "Squad Dados & Mensuração", "Sell-out, estoque, analytics, pós-evento e inteligência."],
            [Layers3, "Plataforma, SRE & Integrações", "Identidade, workflow, APIs, eventos, observabilidade e operação."],
            [ShieldCheck, "Segurança, Privacidade & QA", "Guardrails, LGPD, qualidade e evidência."],
          ].map(([Icon, title, copy]) => {
            const ItemIcon = Icon as LucideIcon;
            return (
              <article key={String(title)} data-reveal>
                <ItemIcon /><div><strong>{String(title)}</strong><span>{String(copy)}</span></div><ArrowRight />
              </article>
            );
          })}
        </div>
      </section>

      <section className="scale theme-purple" id="escala">
        <div className="section-shell">
          <div className="scale-heading" data-reveal>
            <span className="section-number">13 / ESCALABILIDADE</span>
            <h2>Escalar não é só suportar mais usuários.</h2>
            <p>É crescer em diferentes dimensões sem redesenhar a plataforma a cada novo cliente.</p>
          </div>
          <div className="scale-stairs">
            {[
              [Building2, "Tenants e grupos econômicos", "Isolamento de dados, configuração e governança."],
              [Boxes, "Marcas, canais e categorias", "Portfólios e hierarquias configuráveis."],
              [Globe2, "Países, moedas e idiomas", "Localização, calendário e regras fiscais."],
              [Users, "Lojas, SKUs e eventos", "Volume operacional e performance."],
              [Network, "Módulos e integrações", "Ativação progressiva, APIs e feature flags."],
            ].map(([Icon, title, copy], index) => {
              const ItemIcon = Icon as LucideIcon;
              return (
                <article key={String(title)} data-reveal style={{ "--step": index } as React.CSSProperties}>
                  <span>0{index + 1}</span><ItemIcon /><div><h3>{String(title)}</h3><p>{String(copy)}</p></div>
                </article>
              );
            })}
          </div>
          <div className="scale-principles" data-reveal>
            <span>Começar modular</span><span>Extrair quando houver evidência</span><span>Ativar por tenant e país</span><span>Proteger o núcleo</span>
          </div>
        </div>
      </section>

      <section className="success theme-score">
        <div className="section-shell">
          <div className="success-intro" data-reveal>
            <span className="section-number">14 / SUCESSO</span>
            <h2>Login não é adoção.<br />Funcionalidade não é benefício realizado.</h2>
          </div>
          <div className="score-grid">
            {[
              ["Velocidade", "Tempo de planejamento, aprovação, correção e liquidação."],
              ["Execução", "Conformidade, disponibilidade, ações fechadas e evidência."],
              ["Valor", "Margem incremental, baseline validado, desperdício evitado."],
              ["Adoção", "Pessoas certas no processo certo, com menos trabalho paralelo."],
            ].map(([title, copy], index) => (
              <article key={title} data-reveal>
                <span>0{index + 1}</span>
                <strong>{title}</strong>
                <p>{copy}</p>
                <div className="micro-chart"><i /><i /><i /><i /><i /></div>
              </article>
            ))}
          </div>
          <div className="guardrail" data-reveal><ShieldCheck /><b>Guardrails não negociáveis:</b> LGPD, segurança, segregação, auditoria, confiabilidade e custo operacional.</div>
        </div>
      </section>

      <section className="decisions theme-black" id="decisoes">
        <div className="section-shell decision-grid">
          <div className="decision-copy" data-reveal>
            <span className="section-number">15 / PRÓXIMO PASSO</span>
            <h2>Começar pequeno não significa pensar pequeno.</h2>
            <p>
              A primeira onda existe para transformar uma ambição grande em uma decisão segura, com
              evidência suficiente para ampliar.
            </p>
            <div className="decision-progress">
              <div><span>Decisões respondidas</span><strong>{completed}/{decisions.length}</strong></div>
              <div className="progress-track"><i style={{ width: `${(completed / decisions.length) * 100}%` }} /></div>
            </div>
          </div>
          <div className="decision-checklist" data-reveal>
            {decisions.map((decision, index) => (
              <button
                key={decision}
                type="button"
                className={checked[index] ? "checked" : ""}
                aria-pressed={checked[index]}
                onClick={() => toggleDecision(index)}
              >
                <span>{checked[index] ? <Check /> : String(index + 1).padStart(2, "0")}</span>
                <strong>{decision}</strong>
                <ArrowRight />
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wordmark"><span>LAB2</span><b>WIN</b></div>
        <p>Plataforma multimarcas de Trade Marketing</p>
        <a href="#inicio">Voltar ao topo <ArrowDown /></a>
      </footer>
    </main>
  );
}
