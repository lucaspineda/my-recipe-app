export const metadata = {
  title: 'Planos e Preços | Chefinho IA',
  description:
    'Premium com 40 receitas por mês e foto de cada receita, ou um pacote de 10 receitas pago uma vez. Comece grátis com 3 receitas por mês.',
  alternates: { canonical: '/plans' },
  // An app screen, not a page to find on Google: keep it out of search results
  robots: { index: false, follow: true },
};

export default function PlansLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
