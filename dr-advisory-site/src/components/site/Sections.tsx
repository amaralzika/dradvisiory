import { motion, useScroll, useTransform } from "framer-motion";
import {
  BarChart3, Calculator, PenTool, ImageIcon, Megaphone, ShoppingCart, Search, MousePointerClick,
  Rocket, Activity, Coins, Gauge, TrendingUp, Star, Tag, Package, Zap, Check, ArrowRight,
  MessageCircle, Instagram, UserCheck, Database, PiggyBank, Brain, RefreshCw, Layers,
} from "lucide-react";
import { useRef } from "react";
import mascote from "@/assets/dr-mascote.jpg.asset.json";
import { Eyebrow, Logo, Reveal, TiltCard, whatsappLink, INSTAGRAM_URL } from "./shared";

function Heading({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text?: string }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

export function Growth() {
  const cards = [
    [Coins, "01", "Rentabilidade", "Tenha clareza sobre seus custos, margens e lucros para tomar decisões mais inteligentes."],
    [Gauge, "02", "Performance", "Desenvolvemos anúncios estratégicos e campanhas de ADS para melhorar a visibilidade e o desempenho dos seus produtos."],
    [Rocket, "03", "Escalabilidade", "Aplicamos estratégias para otimizar sua operação e preparar sua conta para crescer."],
  ] as const;
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Heading
          eyebrow="O crescimento não acontece por acaso"
          title={<>Vender mais é importante. <span className="text-gradient">Lucrar mais é essencial.</span></>}
          text="Muitos vendedores concentram seus esforços apenas em aumentar as vendas, mas deixam de lado fatores fundamentais como custos, margem de contribuição, precificação e estratégias de anúncios. Nossa assessoria trabalha cada detalhe da operação para construir um crescimento sustentável."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map(([Icon, n, t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <TiltCard className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card/60 p-8">
                <div className="absolute -top-20 -right-20 size-48 rounded-full bg-electric/10 blur-3xl transition-opacity group-hover:bg-violet/25" />
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-glow">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-5xl font-bold text-foreground/10">{n}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  [BarChart3, "Análise e gestão de contas", "Uma visão completa da sua conta, com gestão contínua para manter tudo performando."],
  [Calculator, "Cálculo de custos e precificação", "Preços competitivos que protegem sua margem em cada venda."],
  [PenTool, "Anúncios profissionais", "Anúncios construídos para ranquear melhor e converter mais visitantes em compradores."],
  [ImageIcon, "Títulos, descrições e imagens", "Otimização completa para aparecer nas buscas e convencer no primeiro olhar."],
  [Megaphone, "Estratégias de Mercado Ads", "Campanhas com investimento inteligente e foco em retorno real."],
  [ShoppingCart, "Estratégias de Shopee Ads", "Mais visibilidade na Shopee com campanhas ajustadas ao seu catálogo."],
  [Search, "Análise de concorrência", "Entenda o que seus concorrentes fazem e encontre espaços para vencer."],
  [MousePointerClick, "Otimização de conversão", "Ajustes que transformam visitas em pedidos, sem aumentar seu custo."],
  [TrendingUp, "Aumento de vendas", "Estratégias práticas para destravar o volume de vendas da operação."],
  [Activity, "Acompanhamento de indicadores", "Métricas claras e acompanhamento para decidir com base em dados."],
] as const;

export function Services() {
  return (
    <section id="solucoes" className="relative py-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-96 max-w-4xl rounded-full bg-violet/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Heading
          eyebrow="Nossas soluções"
          title={<>Tudo o que sua operação precisa para <span className="text-gradient">crescer com lucro</span></>}
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 5) * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group h-full rounded-2xl border border-border bg-card/50 p-6 transition-colors hover:border-electric/40 hover:bg-card"
              >
                <Icon className="size-6 text-electric transition-colors group-hover:text-ember" />
                <h3 className="mt-5 text-base font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Marketplaces() {
  const panels = [
    {
      name: "Mercado Livre",
      tone: "ml",
      items: [[Layers, "Gestão de anúncios"], [Star, "Reputação"], [Tag, "Precificação"], [Megaphone, "Mercado Ads"]],
    },
    {
      name: "Shopee",
      tone: "shopee",
      items: [[Megaphone, "Shopee Ads"], [PenTool, "Otimização de anúncios"], [Zap, "Campanhas"], [Package, "Competitividade"]],
    },
  ] as const;
  return (
    <section id="marketplaces" className="py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Heading eyebrow="Especialistas" title={<>Especialistas nos principais <span className="text-gradient">marketplaces</span></>} />
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {panels.map((p, i) => {
            const ml = p.tone === "ml";
            return (
              <Reveal key={p.name} delay={i * 0.15}>
                <TiltCard
                  className={`relative overflow-hidden rounded-3xl border p-8 sm:p-10 ${ml ? "border-ml/25 bg-linear-to-br from-ml/15 via-ml-blue/15 to-card" : "border-shopee/30 bg-linear-to-br from-shopee/25 via-shopee/5 to-card"}`}
                >
                  <div className={`absolute -right-16 -bottom-16 size-64 rounded-full blur-3xl ${ml ? "bg-ml/20" : "bg-shopee/30"}`} />
                  <div className="relative">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${ml ? "bg-ml text-ml-blue" : "bg-shopee text-primary-foreground"}`}>
                      {p.name}
                    </span>
                    <h3 className="mt-6 text-3xl font-bold">
                      {ml ? "Mais reputação, mais vendas, mais margem." : "Mais pedidos com campanhas competitivas."}
                    </h3>
                    <div className="mt-8 grid grid-cols-2 gap-3">
                      {p.items.map(([Icon, t]) => (
                        <div key={t} className="flex items-center gap-3 rounded-xl bg-background/50 p-3">
                          <Icon className={`size-4 shrink-0 ${ml ? "text-ml" : "text-shopee"}`} />
                          <span className="text-sm font-medium">{t}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 flex h-20 items-end gap-1.5">
                      {[30, 42, 36, 55, 48, 64, 70, 66, 82, 95].map((h, j) => (
                        <motion.div
                          key={j}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${h}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.05, duration: 0.6 }}
                          className={`flex-1 rounded-t ${ml ? "bg-ml/70" : "bg-shopee/80"}`}
                        />
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Mercado Livre e Shopee são marcas de seus respectivos titulares. A DR Advisory é uma assessoria independente, sem vínculo oficial com as plataformas.
        </p>
      </div>
    </section>
  );
}

export function Method() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 50%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const steps = [
    ["Diagnóstico", "Analisamos sua conta, seus produtos, custos e oportunidades de melhoria."],
    ["Planejamento", "Desenvolvemos estratégias personalizadas para melhorar a rentabilidade e a performance."],
    ["Otimização", "Executamos melhorias nos anúncios, precificação e campanhas de publicidade."],
    ["Crescimento", "Acompanhamos os indicadores e identificamos novas oportunidades para escalar os resultados."],
  ];
  return (
    <section id="metodo" className="py-28">
      <div className="mx-auto max-w-4xl px-5">
        <Heading eyebrow="Nosso método" title={<>Um processo claro, do diagnóstico ao <span className="text-gradient">crescimento</span></>} />
        <div ref={ref} className="relative mt-16 pl-12 sm:pl-16">
          <div className="absolute top-2 bottom-2 left-4 w-px bg-border sm:left-6" />
          <motion.div style={{ scaleY: scale }} className="absolute top-2 bottom-2 left-4 w-px origin-top bg-brand sm:left-6" />
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={0.05} className="relative pb-14 last:pb-0">
              <span className="absolute top-1 -left-12 grid size-8 place-items-center rounded-full border border-electric/50 bg-background font-display text-xs font-bold text-electric sm:-left-[3.25rem] sm:size-9">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const line = [18, 26, 22, 34, 31, 42, 48, 45, 58, 64, 61, 76];

export function Dashboard() {
  const pts = line.map((v, i) => `${(i / (line.length - 1)) * 100},${100 - v}`).join(" ");
  const kpis = [
    ["Faturamento", "R$ 312.400", "+41%"],
    ["Margem de lucro", "24,6%", "+6,2 p.p."],
    ["Investimento em ADS", "R$ 18.750", "TACOS 6%"],
    ["Conversão", "5,1%", "+1,8 p.p."],
  ];
  return (
    <section id="indicadores" className="py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Heading
          eyebrow="Resultados e indicadores"
          title={<>Decisões guiadas por <span className="text-gradient">números</span></>}
          text="Um exemplo do tipo de painel que acompanhamos em cada operação."
        />
        <Reveal className="mt-16">
          <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-glow sm:p-8">
            <span className="absolute top-4 right-4 rounded-full border border-ember/40 bg-ember/10 px-3 py-1 text-xs font-semibold text-ember">
              Dados ilustrativos
            </span>
            <div className="grid gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map(([k, v, c]) => (
                <div key={k} className="rounded-2xl bg-background/50 p-5">
                  <p className="text-sm text-muted-foreground">{k}</p>
                  <p className="mt-2 font-display text-2xl font-bold">{v}</p>
                  <p className="mt-1 text-xs font-semibold text-electric">{c}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl bg-background/50 p-5 lg:col-span-2">
                <p className="text-sm text-muted-foreground">Evolução do faturamento (12 meses)</p>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="mt-4 h-48 w-full" aria-hidden>
                  <defs>
                    <linearGradient id="lg" x1="0" x2="1">
                      <stop offset="0" stopColor="var(--electric)" />
                      <stop offset="1" stopColor="var(--violet)" />
                    </linearGradient>
                    <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" stopColor="var(--electric)" stopOpacity="0.35" />
                      <stop offset="1" stopColor="var(--electric)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <motion.polygon
                    points={`0,100 ${pts} 100,100`}
                    fill="url(#fill)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 1 }}
                  />
                  <motion.polyline
                    points={pts}
                    fill="none"
                    stroke="url(#lg)"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: "easeInOut" }}
                  />
                </svg>
              </div>
              <div className="rounded-2xl bg-background/50 p-5">
                <p className="text-sm text-muted-foreground">Desempenho dos anúncios</p>
                <div className="mt-5 space-y-4">
                  {[["Anúncio A", 92], ["Anúncio B", 74], ["Anúncio C", 61], ["Anúncio D", 43]].map(([n, v]) => (
                    <div key={n as string}>
                      <div className="flex justify-between text-xs">
                        <span>{n}</span>
                        <span className="text-muted-foreground">{v}%</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          className="h-full rounded-full bg-brand"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${v}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyUs() {
  const items = [
    [UserCheck, "Atendimento estratégico e personalizado"],
    [Database, "Análise orientada por dados"],
    [PiggyBank, "Foco em rentabilidade, não apenas faturamento"],
    [Brain, "Conhecimento especializado em marketplaces"],
    [RefreshCw, "Otimização contínua"],
    [Layers, "Estratégias personalizadas para cada operação"],
  ] as const;
  return (
    <section id="diferenciais" className="py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute inset-10 rounded-full bg-brand opacity-30 blur-3xl" />
          <img
            src={mascote.url}
            alt="Especialista da DR Advisory de braços cruzados"
            width={1199}
            height={1312}
            loading="lazy"
            className="relative mx-auto w-full max-w-md rounded-3xl [mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
          />
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal>
            <Eyebrow>Por que escolher nossa assessoria?</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Mais estratégia. Mais controle. <span className="text-gradient">Mais crescimento.</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {items.map(([Icon, t], i) => (
              <Reveal key={t} delay={i * 0.06}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card/50 p-4">
                  <Icon className="mt-0.5 size-5 shrink-0 text-electric" />
                  <span className="text-sm font-medium">{t}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="px-5 py-28">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-20 text-center sm:px-16">
          <div className="absolute -top-32 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-electric/30 blur-[120px]" />
          <div className="absolute -bottom-40 right-0 size-[360px] rounded-full bg-violet/30 blur-[120px]" />
          <div className="absolute -bottom-20 left-0 size-[240px] rounded-full bg-ember/15 blur-[100px]" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-3xl font-bold sm:text-5xl">
              Está na hora de levar sua operação para o <span className="text-gradient">próximo nível.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Não deixe seu marketplace crescer no improviso. Conte com uma assessoria estratégica para transformar oportunidades em resultados.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-brand px-8 py-5 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.04] active:scale-95"
            >
              <MessageCircle className="size-5" />
              Falar com um especialista pelo WhatsApp
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["Diagnóstico da sua operação", "Atendimento personalizado", "Foco em rentabilidade"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-electric" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground">
            Assessoria estratégica e gestão de contas para vendedores do Mercado Livre e da Shopee.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {[["Soluções", "#solucoes"], ["Método", "#metodo"], ["Indicadores", "#indicadores"], ["Por que nós", "#diferenciais"]].map(([l, h]) => (
              <li key={h}><a href={h} className="hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Serviços</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Gestão de contas</li>
            <li>Precificação</li>
            <li>Anúncios e ADS</li>
            <li><a href="#marketplaces" className="hover:text-foreground">Mercado Livre e Shopee</a></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Contato</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
                <MessageCircle className="size-4" /> +55 17 99106-4262
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
                <Instagram className="size-4" /> @dr_advisory
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} DR Advisory. Todos os direitos reservados.
      </div>
    </footer>
  );
}
