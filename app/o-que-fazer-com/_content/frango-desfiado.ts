import type { Topic } from './types';

// Target search: "o que fazer com frango desfiado" (3,600 a month), also "sobra de frango assado" (390), which gets
// its own section. Food brands rank here, so the page leans on what a home cook does with leftovers.
// Recipes are hand-checked versions of liked or photographed Chefinho IA recipes.
export const frangoDesfiado: Topic = {
  slug: 'frango-desfiado',
  shortName: 'Frango desfiado',
  title: 'O que fazer com frango desfiado: 6 receitas fáceis',
  description:
    'Tem frango desfiado ou sobrou frango assado? Veja 6 receitas fáceis, do escondidinho à coxinha, ou diga o que tem em casa e o Chefinho IA monta a receita.',
  eyebrow: 'Frango',
  h1: 'O que fazer com frango desfiado?',
  answer:
    'Frango desfiado vira escondidinho, panqueca, torta, coxinha, sanduíche ou salpicão. Refogado antes com cebola, alho e tomate, ele fica úmido e temperado para qualquer uma dessas receitas.',
  updatedAt: '2026-12-02',
  updatedAtLabel: '2 de dezembro de 2026',
  heroIngredients: ['frango desfiado', 'requeijão', 'milho'],
  heroCtaTitle: 'O que mais você tem aí?',
  heroCtaLabel: 'Gerar receita com frango',
  dataFact:
    'Mais da metade das 183 receitas com frango desfiado que o Chefinho IA já montou leva queijo, e quase um terço leva creme de leite.',
  recipesTitle: '6 receitas com frango desfiado',
  recipes: [
    {
      id: 'escondidinho-de-frango',
      name: 'Escondidinho de frango',
      ingredients: [
        '500 g de frango desfiado',
        '1 kg de mandioca ou de batata',
        '1/2 xícara de leite e 1 colher (sopa) de manteiga',
        '1 cebola e 2 tomates picados',
        '200 g de muçarela ralada',
      ],
      how: 'Cozinhe a mandioca ou a batata em água com sal até ficar bem macia e amasse com o leite e a manteiga. Refogue a cebola e o tomate, junte o frango e cozinhe por 5 minutos. Num refratário, faça uma camada de purê, uma de frango e outra de purê. Cubra com a muçarela e asse a 180 °C por uns 20 minutos, até dourar.',
      tip: 'Calabresa picada no recheio, como na foto, deixa o escondidinho com gosto defumado.',
      photo: {
        src: '/images/o-que-fazer-com/escondidinho-de-frango.jpg',
        alt: 'Escondidinho num refratário, com purê por cima e recheio de frango desfiado com calabresa',
      },
      formIngredients: ['frango desfiado', 'mandioca', 'tomate', 'muçarela'],
    },
    {
      id: 'panqueca-de-frango',
      name: 'Panqueca de frango',
      ingredients: [
        '1 xícara de farinha de trigo',
        '1 xícara de leite',
        '2 ovos',
        '2 xícaras de frango desfiado refogado',
        '1 xícara de molho de tomate',
        'muçarela ou queijo ralado para cobrir',
      ],
      how: 'Bata a farinha, o leite, os ovos e uma pitada de sal até a massa ficar lisa. Numa frigideira antiaderente untada, espalhe uma concha pequena de massa e doure os dois lados. Recheie cada disco com o frango, enrole e arrume num refratário. Cubra com o molho e o queijo e leve ao forno até derreter.',
      photo: {
        src: '/images/o-que-fazer-com/panqueca-de-frango.jpg',
        alt: 'Panquecas dobradas ao meio, recheadas com frango desfiado, num prato branco',
      },
      formIngredients: ['frango desfiado', 'farinha de trigo', 'leite', 'ovo'],
    },
    {
      id: 'torta-de-frango',
      name: 'Torta de frango de liquidificador',
      ingredients: [
        '3 ovos',
        '2 xícaras de leite',
        '1 xícara de óleo',
        '2 xícaras de farinha de trigo',
        '1 colher (sopa) de fermento em pó',
        '2 xícaras de frango desfiado refogado com milho e tomate',
      ],
      how: 'Bata os ovos, o leite, o óleo, a farinha e uma pitada de sal no liquidificador e misture o fermento com uma colher. Despeje metade da massa numa forma untada, espalhe o recheio e cubra com o resto. Asse a 180 °C por cerca de 40 minutos, até dourar e o palito sair limpo.',
      tip: 'Queijo ralado por cima da massa forma uma casquinha.',
      formIngredients: ['frango desfiado', 'ovo', 'leite', 'farinha de trigo', 'milho'],
    },
    {
      id: 'coxinha',
      name: 'Coxinha de frango',
      ingredients: [
        '2 xícaras de caldo de galinha',
        '2 xícaras de farinha de trigo',
        '1 colher (sopa) de manteiga',
        '2 xícaras de frango desfiado refogado',
        '3 colheres (sopa) de requeijão',
        '1 ovo batido e farinha de rosca para empanar',
      ],
      how: 'Ferva o caldo com a manteiga, despeje a farinha de uma vez e mexa sem parar até a massa soltar do fundo da panela. Deixe amornar e sove até ficar lisa. Misture o frango com o requeijão. Abra uma bolinha de massa na mão, recheie, feche em formato de gota, passe no ovo e na farinha de rosca e frite em óleo quente até dourar.',
      tip: 'O caldo da carcaça do frango assado serve para a massa.',
      formIngredients: ['frango desfiado', 'farinha de trigo', 'requeijão', 'farinha de rosca'],
    },
    {
      id: 'sanduiche-de-frango',
      name: 'Sanduíche ou wrap de frango',
      ingredients: [
        '200 g de frango desfiado',
        '4 colheres (sopa) de requeijão',
        '2 colheres (sopa) de milho',
        'pão de forma ou tortilha',
        'muçarela, se quiser',
      ],
      how: 'Misture o frango, o requeijão e o milho até virar uma pasta e acerte o sal. Espalhe no pão de forma, feche e doure na frigideira, de 2 a 3 minutos de cada lado. Na tortilha, espalhe a pasta, cubra com muçarela, dobre ao meio e doure dos dois lados.',
      photo: {
        src: '/images/o-que-fazer-com/wrap-de-frango.jpg',
        alt: 'Tortilha aberta com frango desfiado, milho, azeitona e queijo ralado',
      },
      formIngredients: ['frango desfiado', 'requeijão', 'milho', 'pão de forma'],
    },
    {
      id: 'salpicao',
      name: 'Salpicão de frango',
      ingredients: [
        '500 g de frango desfiado',
        '1 cenoura ralada',
        '1 lata de milho escorrido',
        '1 maçã verde em cubos',
        '1/2 xícara de maionese',
        'batata palha para servir',
      ],
      how: 'Misture o frango, a cenoura, o milho e a maçã. Junte a maionese aos poucos, até ficar do jeito que você gosta, e acerte o sal. Leve à geladeira e coloque a batata palha só na hora de servir, para ela continuar crocante.',
      tip: 'Calabresa ou bacon fritos em cubos dão um gosto defumado.',
      photo: {
        src: '/images/o-que-fazer-com/salpicao-de-frango.jpg',
        alt: 'Frango desfiado com cubos de calabresa, maçã verde, abacaxi, cenoura ralada e maionese, prontos para misturar',
      },
      formIngredients: ['frango desfiado', 'cenoura', 'milho', 'maionese'],
    },
  ],
  extra: {
    id: 'como-desfiar',
    navLabel: 'Frango assado',
    title: 'Como desfiar frango assado ou cozido',
    intro: 'Vale para a sobra do frango assado de domingo ou para o peito de frango cozido na hora.',
    items: [
      {
        name: 'Sobra de frango assado',
        how: 'Tire a pele e os ossos com o frango ainda morno, que a carne solta mais fácil, e desfie com dois garfos. A carne já vem temperada, então prove antes de pôr sal na nova receita.',
      },
      {
        name: 'Peito de frango cru',
        how: 'Cozinhe em água com sal, alho e louro por uns 20 minutos, até ficar macio. Desfie ainda quente com dois garfos, ou bata por alguns segundos na batedeira.',
      },
      {
        name: 'A carcaça',
        how: 'Cozinhe os ossos com água, cebola, cenoura e louro em fogo baixo por cerca de 1 hora. O caldo serve para a massa da coxinha, para sopa ou para risoto.',
      },
    ],
    formIngredients: ['frango assado', 'cebola', 'tomate', 'requeijão'],
    ctaLabel: 'Gerar receita com frango assado',
  },
  faqTitle: 'Como guardar frango desfiado',
  faq: [
    {
      question: 'Quanto tempo o frango desfiado dura na geladeira?',
      answer: 'De 3 a 4 dias, num pote bem fechado. Vale também para a sobra de frango assado.',
    },
    {
      question: 'Dá para congelar frango desfiado?',
      answer:
        'Dá. Separe em porções, em potes ou saquinhos fechados, e use em até 3 a 4 meses. Descongele na geladeira, de um dia para o outro.',
    },
    {
      question: 'Como esquentar sem ressecar?',
      answer:
        'Junte um pouco de caldo, molho ou requeijão e aqueça em fogo baixo, mexendo, até ficar bem quente por inteiro.',
    },
  ],
  faqFromUsda: true,
  related: ['frango-e-batata', 'arroz-que-sobrou'],
  ogImage: {
    src: '/images/o-que-fazer-com/og-frango-desfiado.jpg',
    alt: 'Panquecas recheadas com frango desfiado',
  },
};
