import Link from 'next/link';
import * as React from 'react';
import { CalendarRange, Utensils } from 'lucide-react';
import { useUserStore } from '../../store/user';
import { useSignedInPending } from '../../hooks/useSignedInPending';
import { useRecipeStore } from '../../store/recipe';
import { signOut, getAuth } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Button from '../Button/Button';
import { trackEvent } from '../../lib/analytics';

export default function DesktopMenu() {
  const router = useRouter();
  const auth = getAuth();
  const { user } = useUserStore();
  const signedInPending = useSignedInPending();
  const { setShowRecipe } = useRecipeStore();

  const handleSignout = () => {
    trackEvent('user_signout');
    router.push('/');
    signOut(auth).then(() => {
      setShowRecipe(false);
      router.push('/');
      console.log('user is signed out');
    });
  };

  const handleSupportClick = () => {
    trackEvent('user_support_click');
  };

  return (
    <header className="flex justify-between items-center bg-[#f6e8d3] p-4 shadow-md text-base">
      <p className="flex items-center gap-2 text-lg">
        <Utensils className="text-red text-tertiary w-5 h-5" />
        <Link href="/" className="no-underline text-black">
          Chefinho IA
        </Link>
      </p>
      {user ? (
        <nav className="text-black">
          <ul className="flex gap-4">
            <li>
              <Link className="no-underline text-black font-normal" href="/recipe">
                Criar Receita
              </Link>
            </li>
            <li>
              <Link className="no-underline text-black font-normal" href="/minhas-receitas">
                Minhas Receitas
              </Link>
            </li>
            <li>
              <Link className="no-underline text-black font-normal" href="/lista-de-compras">
                Lista de Compras
              </Link>
            </li>
            <li>
              <Link className="no-underline text-black font-normal inline-flex items-center gap-1" href="/planejamento">
                <CalendarRange className="h-4 w-4" />
                Planejamento
              </Link>
            </li>
            <li>
              <Link className="no-underline text-black font-normal" href="/plans">
                Meu Plano
              </Link>
            </li>
            <li>
              <Link className="no-underline text-black font-normal" href="/profile">
                Perfil
              </Link>
            </li>
            <li>
              <a 
                href="https://wa.me/5511976783992" 
                target="_blank" 
                rel="noopener noreferrer"
                className="no-underline text-black font-normal"
                onClick={handleSupportClick}
              >
                Suporte
              </a>
            </li>
            <li>
              <p className="no-underline text-black font-normal cursor-pointer" onClick={handleSignout}>
                Sair
              </p>
            </li>
          </ul>
        </nav>
      ) : signedInPending ? null : (
        <nav className="text-black">
          <ul className="flex items-center gap-4">
            <li>
              <Link className="no-underline text-black font-normal" href="/signup">
                Criar conta
              </Link>
            </li>
            <li>
              <Button
                className="!py-2 px-4 w-min rounded-md border-none shadow-lg self-center text-sm"
                onClick={() => router.push('/login')}
              >
                Login
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
