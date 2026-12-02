// The public plans page (page.tsx is a client component, so its metadata lives here). Without it the page showed the
// home page's title and description. It answers searches like "é pago?" and "tem versão grátis?".
export const metadata = {
  title: 'Planos e preços: comece grátis | Chefinho IA',
  description:
    'Comece grátis com 3 receitas por mês. Premium com 40 receitas por mês e foto de cada receita, ou um pacote de 10 receitas pago uma vez, que não expira.',
  alternates: { canonical: '/plans-public' },
};

export default function PlansPublicLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
