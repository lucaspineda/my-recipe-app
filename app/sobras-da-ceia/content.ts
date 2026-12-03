// Copy for /sobras-da-ceia, the first page built to rank on Google (growth plan, channel 3, move 5).
// Hand-written. Keep claims checkable: no invented numbers, ratings or user counts. The storage answers follow
// USDA FSIS (STORAGE_SOURCE); change them only against that page.

export const PAGE_PATH = '/sobras-da-ceia';
export const PAGE_URL = `https://chefinhoia.com.br${PAGE_PATH}`;
// pageName on page_visit and on the button clicks (see RecipeButton.tsx)
export const PAGE_NAME = 'sobras-da-ceia';

export const TITLE = 'O que fazer com as sobras da ceia: peru, chester, pernil, arroz e farofa | Chefinho IA';
export const DESCRIPTION =
  'Sobrou peru, chester, pernil, arroz ou farofa? Veja receitas fáceis para cada sobra da ceia, ou diga o que tem em casa e o Chefinho IA monta a receita na hora.';
export const H1 = 'O que fazer com as sobras da ceia?';
export const INTRO =
  'Sobrou peru, chester, pernil, arroz ou farofa? Veja ideias fáceis para cada sobra, ou diga o que mais você tem em casa e o Chefinho IA monta a receita na hora.';

// Shown on the page and in the Article structured data. Update both when the copy changes.
export const UPDATED_AT = '2026-11-30';
export const UPDATED_AT_LABEL = '30 de novembro de 2026';

export const HERO_INGREDIENTS = ['peru assado', 'arroz cozido', 'farofa'];

export type Dish = { name: string; how: string };

export type LeftoverSection = {
  id: 'peru' | 'chester' | 'pernil' | 'arroz' | 'farofa';
  navLabel: string;
  title: string;
  intro: string;
  dishes: Dish[];
  tip?: string;
  // A page with more ideas for this leftover (it links back here, so the two don't compete for the same search)
  more?: { href: string; label: string };
  photo: { src: string; alt: string };
  // What the recipe form opens with. Visitors can remove or add ingredients there.
  ingredients: string[];
  ctaTitle: string;
  ctaLabel: string;
};

export const SECTIONS: LeftoverSection[] = [
  {
    id: 'peru',
    navLabel: 'Peru',
    title: 'O que fazer com sobra de peru',
    intro:
      'O peito do peru costuma ficar seco no dia seguinte. Desfie a carne e use em pratos com molho, creme ou maionese, que devolvem a suculência.',
    dishes: [
      {
        name: 'Salpicão de peru',
        how: 'Misture o peru desfiado com maionese, cenoura ralada, milho e salsinha. Coloque a batata palha só na hora de servir, para ela continuar crocante.',
      },
      {
        name: 'Fricassê de peru',
        how: 'Refogue o peru com cebola e junte creme de leite, requeijão e milho. Cubra com muçarela e batata palha e leve ao forno até gratinar.',
      },
      {
        name: 'Torta de liquidificador',
        how: 'Bata ovos, leite, óleo, farinha de trigo e fermento. Despeje metade numa forma untada, espalhe o peru com tomate e queijo, cubra com o resto da massa e asse até dourar.',
      },
      {
        name: 'Sanduíche quente de peru',
        how: 'Pão, fatias de peru, queijo e um pouco de mostarda ou maionese. Doure na frigideira ou na sanduicheira até o queijo derreter.',
      },
    ],
    tip: 'Sobrou a carcaça? Cozinhe com água, cebola, cenoura e louro em fogo baixo por cerca de 1 hora. O caldo serve de base para sopa ou risoto.',
    photo: {
      src: '/images/sobras-da-ceia/salpicao.jpg',
      alt: 'Salpicão com carne desfiada, cubos de calabresa, cenoura ralada e maionese',
    },
    ingredients: ['peru assado', 'cebola', 'creme de leite', 'queijo'],
    ctaTitle: 'Sua receita com sobra de peru',
    ctaLabel: 'Gerar receita com peru',
  },
  {
    id: 'chester',
    navLabel: 'Chester',
    title: 'O que fazer com sobra de chester',
    intro:
      'O chester tem bastante carne no peito e na coxa, e ela desfia fácil. Se a ave veio temperada, prove antes de colocar sal na nova receita.',
    dishes: [
      {
        name: 'Strogonoff de chester',
        how: 'Refogue cebola, junte o chester desfiado, molho de tomate e creme de leite e desligue assim que esquentar. Sirva com arroz e batata palha.',
      },
      {
        name: 'Panqueca de chester',
        how: 'Bata ovo, leite e farinha para a massa. Recheie com o chester desfiado e cubra com molho de tomate e queijo ralado.',
      },
      {
        name: 'Escondidinho de chester',
        how: 'Purê de batata ou de mandioca por baixo e por cima, chester refogado com cebola e tomate no meio. Espalhe queijo ralado e leve ao forno até dourar.',
      },
      {
        name: 'Wrap de chester',
        how: 'Enrole o chester desfiado com alface, tomate e requeijão numa tortilha e doure dos dois lados na frigideira.',
      },
    ],
    tip: 'A carcaça do chester também rende caldo, do mesmo jeito que a do peru.',
    photo: {
      src: '/images/sobras-da-ceia/panqueca-recheada.jpg',
      alt: 'Panqueca dobrada com recheio de carne desfiada e queijo, na frigideira',
    },
    ingredients: ['chester assado', 'cebola', 'tomate', 'queijo'],
    ctaTitle: 'Sua receita com sobra de chester',
    ctaLabel: 'Gerar receita com chester',
  },
  {
    id: 'pernil',
    navLabel: 'Pernil',
    title: 'O que fazer com sobra de pernil',
    intro:
      'Pernil assado desfia fácil e fica ainda melhor com molho. Tire a carne do osso e guarde o caldo da assadeira, que dá sabor ao que você fizer depois.',
    dishes: [
      {
        name: 'Sanduíche de pernil',
        how: 'Refogue o pernil desfiado com cebola, tomate e pimentão até formar um molho grosso. Sirva no pão francês.',
      },
      {
        name: 'Feijão tropeiro com pernil',
        how: 'Doure o pernil em cubos e junte feijão cozido e escorrido, couve picada e ovos mexidos. Termine com farinha de mandioca ou com a farofa que sobrou.',
      },
      {
        name: 'Arroz carreteiro de pernil',
        how: 'Frite cebola e alho, junte o pernil em pedaços e a sobra de arroz e mexa até tudo esquentar. Termine com cheiro-verde.',
      },
      {
        name: 'Pernil acebolado',
        how: 'Aqueça fatias de pernil na frigideira com bastante cebola em rodelas até dourar. Fica pronto em poucos minutos e acompanha arroz e farofa.',
      },
    ],
    tip: 'O osso do pernil dá sabor ao feijão. Cozinhe junto e retire antes de servir.',
    photo: {
      src: '/images/sobras-da-ceia/arroz-carreteiro.jpg',
      alt: 'Arroz carreteiro com pedaços de carne, calabresa e dois ovos fritos na frigideira',
    },
    ingredients: ['pernil assado', 'cebola', 'tomate', 'pimentão'],
    ctaTitle: 'Sua receita com sobra de pernil',
    ctaLabel: 'Gerar receita com pernil',
  },
  {
    id: 'arroz',
    navLabel: 'Arroz',
    title: 'O que fazer com sobra de arroz',
    intro:
      'Arroz que passou a noite na geladeira é o melhor para bolinho e arroz frito, porque os grãos ficam mais secos e não empapam. Vale para arroz branco e para arroz à grega.',
    dishes: [
      {
        name: 'Bolinho de arroz',
        how: 'Amasse o arroz com ovo, queijo ralado e cheiro-verde e junte farinha de trigo aos poucos, até dar liga. Modele e frite, ou asse na air fryer.',
      },
      {
        name: 'Arroz frito',
        how: 'Mexa ovos na frigideira e junte o arroz, legumes picados e um pouco de shoyu. Use fogo alto e mexa sem parar.',
      },
      {
        name: 'Arroz de forno',
        how: 'Misture o arroz com molho de tomate, milho, ervilha e a carne que sobrou da ceia. Cubra com queijo e asse até dourar.',
      },
      {
        name: 'Arroz cremoso',
        how: 'Volte o arroz à panela com um pouco de leite ou caldo, requeijão e queijo ralado. Mexa em fogo baixo até ficar cremoso.',
      },
    ],
    more: { href: '/o-que-fazer-com/arroz-que-sobrou', label: 'Mais receitas com arroz que sobrou' },
    photo: {
      src: '/images/sobras-da-ceia/bolinho-de-arroz.jpg',
      alt: 'Bolinhos de arroz dourados com milho, ervilha e rodelas de calabresa',
    },
    ingredients: ['arroz cozido', 'ovo', 'queijo ralado', 'cheiro-verde'],
    ctaTitle: 'Sua receita com sobra de arroz',
    ctaLabel: 'Gerar receita com arroz',
  },
  {
    id: 'farofa',
    navLabel: 'Farofa',
    title: 'O que fazer com sobra de farofa',
    intro:
      'Farofa de ceia já vem temperada e muitas vezes leva bacon, linguiça, ovo ou frutas secas. Use como um ingrediente pronto, que dá sabor e crocância.',
    dishes: [
      {
        name: 'Feijão tropeiro rápido',
        how: 'Misture feijão cozido e escorrido, couve refogada e ovos mexidos, e vá juntando a farofa até chegar no ponto que você gosta.',
      },
      {
        name: 'Mexidão',
        how: 'Na mesma panela, esquente arroz, feijão, ovo mexido e a carne que sobrou. Ponha a farofa por cima no fim, para ela não amolecer.',
      },
      {
        name: 'Empanado de frango ou peixe',
        how: 'Passe o filé no ovo batido e depois na farofa, e asse no forno ou na air fryer. Se a farofa tiver pedaços grandes, bata rápido no liquidificador.',
      },
      {
        name: 'Cobertura para gratinados',
        how: 'Use no lugar da farinha de rosca em cima de escondidinho, arroz de forno ou legumes assados.',
      },
    ],
    photo: {
      src: '/images/sobras-da-ceia/feijao-tropeiro.jpg',
      alt: 'Feijão tropeiro com bacon e cebolinha numa travessa de barro',
    },
    ingredients: ['farofa', 'feijão cozido', 'ovo', 'couve'],
    ctaTitle: 'Sua receita com sobra de farofa',
    ctaLabel: 'Gerar receita com farofa',
  },
];

export const STORAGE_SOURCE = {
  label: 'USDA Food Safety and Inspection Service, “Leftovers and Food Safety” (em inglês)',
  url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety',
};

// Real questions and answers shown on the page, so they also go in the FAQPage structured data
export const STORAGE_FAQ: { question: string; answer: string }[] = [
  {
    question: 'Quanto tempo a comida da ceia pode ficar fora da geladeira?',
    answer:
      'Até 2 horas depois de servida. Em dia muito quente, acima de 32 °C, até 1 hora. Passou disso, o mais seguro é jogar fora.',
  },
  {
    question: 'Quantos dias as sobras duram na geladeira?',
    answer:
      'De 3 a 4 dias. No congelador, ficam boas por 3 a 4 meses. Depois disso continuam seguras, mas perdem sabor e umidade.',
  },
  {
    question: 'Como guardar peru, chester e pernil?',
    answer:
      'Tire a carne do osso, corte em pedaços menores e guarde em potes rasos e bem fechados. Assim ela esfria mais rápido do que a peça inteira.',
  },
  {
    question: 'Como esquentar as sobras?',
    answer:
      'Até ficarem bem quentes por inteiro, ou 74 °C se você tiver um termômetro. Molhos e caldos devem ferver. No micro-ondas, tampe o pote e mexa na metade do tempo.',
  },
];
