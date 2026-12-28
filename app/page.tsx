import type { Metadata } from 'next';
import HomeEntry from './components/HomeEntry/HomeEntry';

// The home page's own title and canonical (SEO audit, change 6). The title keeps "gerador de receitas" and "IA",
// which bring most search clicks, and adds "com o que você tem em casa". Rollback rule: compare 28 days before and
// after in Search Console; go back to "Chefinho IA - Criador de receitas com IA" if clicks on "ia de receitas" +
// "gerador de receitas" fall more than 20%.
// The canonical folds /?utm_…, /?gclid=… and /?lp=… into "/".
export const metadata: Metadata = {
  title: { absolute: 'Chefinho IA: gerador de receitas com o que você tem em casa' },
  alternates: { canonical: '/' },
};

export default function Home() {
  return <HomeEntry />;
}
