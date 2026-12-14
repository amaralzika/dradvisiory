import { createFileRoute } from "@tanstack/react-router";
import { Header, Hero, Loader } from "@/components/site/Hero";
import { Dashboard, FinalCta, Footer, Growth, Marketplaces, Method, Services, WhyUs } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DR Advisory — Assessoria estratégica para Mercado Livre e Shopee" },
      { name: "description", content: "Gestão de contas, precificação, anúncios e ADS para vender mais e lucrar mais no Mercado Livre e na Shopee." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="overflow-x-clip">
      <Loader />
      <Header />
      <main>
        <Hero />
        <Growth />
        <Services />
        <Marketplaces />
        <Method />
        <Dashboard />
        <WhyUs />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
