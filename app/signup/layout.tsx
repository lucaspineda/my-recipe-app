export const metadata = {
  title: 'Criar conta | Chefinho IA',
  description: 'Crie sua conta gratuita no Chefinho IA e comece a gerar receitas personalizadas com os ingredientes que você já tem em casa.',
  alternates: { canonical: '/signup' },
  // An app screen, not a page to find on Google: keep it out of search results
  robots: { index: false, follow: true },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
