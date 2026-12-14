import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Menu, X, TrendingUp, ShoppingBag, Target, Package, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo, whatsappLink } from "./shared";

const links = [
  ["Soluções", "#solucoes"],
  ["Marketplaces", "#marketplaces"],
  ["Método", "#metodo"],
  ["Indicadores", "#indicadores"],
  ["Por que nós", "#diferenciais"],
] as const;

export function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1300);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-surface"
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Logo className="scale-150" />
            </motion.div>
            <div className="h-px w-40 overflow-hidden bg-border">
              <motion.div
                className="h-full bg-brand"
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "glass border-x-0 border-t-0" : ""}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <a href="#top" aria-label="DR Advisory — início">
          <Logo />
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l}
            </a>
          ))}
        </nav>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform hover:scale-105 lg:inline-flex"
        >
          Falar com especialista
        </a>
        <button
          className="lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="glass overflow-hidden border-x-0 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map(([l, h]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="py-2 text-base">
                  {l}
                </a>
              ))}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="mt-2 rounded-full bg-brand px-4 py-3 text-center font-semibold text-primary-foreground"
              >
                Falar com especialista
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

const bars = [32, 45, 38, 56, 50, 68, 62, 80, 74, 92];

function Float({ children, className, d = 0 }: { children: React.ReactNode; className: string; d?: number }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: [0, -10, 0] }}
      transition={{ opacity: { delay: 1.4 + d, duration: 0.6 }, y: { duration: 5 + d * 2, repeat: Infinity, ease: "easeInOut", delay: d } }}
    >
      {children}
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px] [perspective:1200px]">
      <div className="absolute inset-8 rounded-full bg-brand opacity-25 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, rotateX: 20, rotateY: -20, y: 40 }}
        animate={{ opacity: 1, rotateX: 10, rotateY: -14, y: 0 }}
        transition={{ delay: 1.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="glass absolute inset-x-6 top-16 rounded-3xl p-6 shadow-glow sm:inset-x-10"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Faturamento mensal</p>
            <p className="font-display text-3xl font-bold">R$ 248.930</p>
          </div>
          <span className="rounded-full bg-electric/15 px-2.5 py-1 text-xs font-semibold text-electric">+38,4%</span>
        </div>
        <div className="mt-6 flex h-36 items-end gap-2">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t-md bg-linear-to-t from-violet/60 to-electric"
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 1.6 + i * 0.07, duration: 0.7 }}
            />
          ))}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          {[
            ["Conversão", "4,8%"],
            ["Margem", "22,1%"],
            ["ROAS", "7,3x"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-background/50 p-2">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</p>
              <p className="font-display font-semibold">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[10px] text-muted-foreground">* Dados ilustrativos</p>
      </motion.div>

      <Float className="left-0 top-4" d={0}>
        <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid size-9 place-items-center rounded-xl bg-ml text-ml-blue">
            <ShoppingBag className="size-4" />
          </span>
          <div>
            <p className="text-xs font-semibold">Novo pedido</p>
            <p className="text-[11px] text-muted-foreground">Mercado Livre · R$ 389,90</p>
          </div>
        </div>
      </Float>
      <Float className="-right-2 top-1/2" d={0.6}>
        <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
          <span className="grid size-9 place-items-center rounded-xl bg-shopee text-primary-foreground">
            <Package className="size-4" />
          </span>
          <div>
            <p className="text-xs font-semibold">Pedido enviado</p>
            <p className="text-[11px] text-muted-foreground">Shopee · #48213</p>
          </div>
        </div>
      </Float>
      <Float className="bottom-6 left-4" d={1.1}>
        <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
          <TrendingUp className="size-5 text-ember" />
          <p className="text-xs font-semibold">Lucro líquido em alta</p>
        </div>
      </Float>
    </div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, 150]);
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      <motion.div style={{ y: yBg }} className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -top-40 left-1/4 size-[520px] rounded-full bg-electric/25 blur-[120px]" />
        <div className="absolute top-20 right-0 size-[420px] rounded-full bg-violet/25 blur-[120px]" />
        <div className="absolute bottom-0 left-0 size-[260px] rounded-full bg-ember/10 blur-[100px]" />
      </motion.div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="flex flex-wrap gap-2"
          >
            {[
              [Target, "Gestão estratégica"],
              [TrendingUp, "Mais rentabilidade"],
              [Sparkles, "Escala inteligente"],
            ].map(([Icon, t], i) => {
              const I = Icon as typeof Target;
              return (
                <motion.span
                  key={t as string}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.8 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground"
                >
                  <I className="size-3.5 text-electric" /> {t as string}
                </motion.span>
              );
            })}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-6 text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Seu marketplace pode vender muito mais.{" "}
            <span className="text-gradient">Nós sabemos como.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.55, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            Transformamos operações no Mercado Livre e na Shopee em negócios mais estratégicos, rentáveis
            e preparados para crescer.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
            >
              Quero alavancar minhas vendas
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#solucoes"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card/40 px-7 py-4 font-semibold transition-colors hover:bg-card"
            >
              Conheça nossas soluções
            </a>
          </motion.div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
