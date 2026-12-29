"use client";

import Image from "next/image";
import MealForm from "../components/MealForm/MealForm";
import { useRef, Suspense } from 'react';
import TestimonialSection from "../components/TestimonialSection/TestimonialSection";
import StatsSection from "../components/StatsSection/StatsSection";
import FeaturesSection from "../components/FeaturesSection/FeaturesSection";
import HowItWorksSection from "../components/HowItWorksSection/HowItWorksSection";
import RecipeTopicLinks from "../components/RecipeTopicLinks/RecipeTopicLinks";

// Control arm of the landing A/B test: the landing page as it was before the redesign.
export default function LegacyLanding() {
  const targetRef = useRef(null);
  const handleSignupClick = () => {
    targetRef.current.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="bg-primary flex items-center flex-col">
      <main className="flex items-center flex-col text-center w-full mb-24">
        {/* width and height are the files' real sizes, so the browser saves the space before they load and the text
            below doesn't jump. No w-auto: it makes the saved space 0. priority: they are on the first screen. */}
        <Image
          src="/images/yellow-wave.svg"
          width={339}
          height={183}
          priority
          alt="landing page decoration"
          className="absolute left-0 top-[-20px] md:w-[1200px]"
        />
        <Image
          src="/images/people-cooking.svg"
          width={243}
          height={201}
          priority
          alt="Pessoas cozinhando receitas criadas com inteligência artificial"
          className="mt-20 z-10"
        />
        {/* H1 and first line in the words people search (SEO audit, change 7). The brand is in the header. 28px keeps it to 2 lines on phones. */}
        <h1 className="font-semibold mt-16 z-10 px-6 leading-tight text-[28px] md:text-[32px]">Receitas com o que você tem em casa</h1>
        <article className="mt-4 w-80 z-10 md:w-[420px] md:text-lg">
          <p>
            O Chefinho IA é um gerador de receitas com inteligência artificial: diga os ingredientes que você tem e receba uma receita completa, com o passo a passo.
          </p>
        </article>
        <button
          onClick={handleSignupClick}
          className="bg-secondary w-full mt-24 py-4 text-white rounded-xl
					border-none shadow-[0px_0px_10px_rgba(3,3,3,0.1) z-10 font-semibold md:w-96"
        >
          Começar
        </button>
      </main>
      
      <StatsSection />
      
      <FeaturesSection />
      
      <HowItWorksSection />
      
      <TestimonialSection />
      
      <div data-meal-form>
        <Suspense fallback={null}>
          <MealForm ref={targetRef} />
        </Suspense>
      </div>

      <RecipeTopicLinks />
    </div>
  );
}
