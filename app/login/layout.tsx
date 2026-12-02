export const metadata = {
  title: 'Entrar | Chefinho IA',
  description: 'Acesse sua conta do Chefinho IA para criar e salvar receitas personalizadas com inteligência artificial.',
  alternates: { canonical: '/login' },
  // An app screen, not a page to find on Google: keep it out of search results
  robots: { index: false, follow: true },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
