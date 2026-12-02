export const metadata = {
  title: 'Criar receita com IA | Chefinho IA',
  description: 'Informe os ingredientes que você já tem em casa e deixe a inteligência artificial criar uma receita personalizada para você.',
  alternates: { canonical: '/recipe' },
  // An app screen, not a page to find on Google: keep it out of search results
  robots: { index: false, follow: true },
};

export default function RecipeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
