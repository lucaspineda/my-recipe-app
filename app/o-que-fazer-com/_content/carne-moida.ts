import type { Topic } from './types';

// Target search: "o que fazer com carne moída" (4,400 a month), the biggest topic in batch 1. Carne moída com batata
// gets its own page in batch 2 ("receita com carne moída e batata"), so this page leaves batata recheada out.
// Recipes are hand-checked versions of liked or photographed Chefinho IA recipes.
export const carneMoida: Topic = {
  slug: 'carne-moida',
  shortName: 'Carne moída',
  title: 'O que fazer com carne moída: 6 receitas fáceis',
  description:
    'Tem carne moída em casa? Veja 6 receitas fáceis, do escondidinho ao pastel de forno, ou diga o que mais tem e o Chefinho IA monta a receita na hora.',
  eyebrow: 'Carne',
  h1: 'O que fazer com carne moída?',
  answer:
    'Carne moída vira escondidinho, macarrão à bolonhesa, bolinho, panqueca, pastel de forno ou um refogado para o arroz com feijão. Refogada com cebola, alho e tomate, ela é a base de quase todas essas receitas.',
  updatedAt: '2026-12-02',
  updatedAtLabel: '2 de dezembro de 2026',
  heroIngredients: ['carne moída', 'tomate', 'cebola'],
  heroCtaTitle: 'O que mais tem na cozinha?',
  heroCtaLabel: 'Gerar receita com carne moída',
  dataFact:
    'Mais da metade das 372 receitas com carne moída que o Chefinho IA já montou leva tomate ou molho de tomate. Mais de uma em cada quatro vira escondidinho.',
  recipesTitle: '6 receitas com carne moída',
  recipes: [
    {
      id: 'carne-moida-refogada',
      name: 'Carne moída refogada',
      ingredients: [
        '500 g de carne moída',
        '1 cebola e 3 dentes de alho picados',
        '2 tomates picados',
        '1/2 pimentão picado',
        'azeitona e cheiro-verde, se tiver',
        'sal',
      ],
      how: 'Aqueça um fio de óleo e doure a carne em fogo alto, mexendo para soltar os grãos. Junte a cebola, o alho e o pimentão e refogue até murchar. Acrescente o tomate e 1/2 xícara de água e cozinhe por uns 10 minutos, até formar um molhinho. Termine com azeitona e cheiro-verde.',
      tip: 'Com arroz, feijão, ovo frito e queijo por cima, vira prato feito.',
      photo: {
        src: '/images/o-que-fazer-com/carne-moida-refogada.jpg',
        alt: 'Prato feito com arroz, feijão, carne moída com queijo ralado e ovo frito',
      },
      formIngredients: ['carne moída', 'tomate', 'cebola', 'pimentão'],
    },
    {
      id: 'escondidinho-de-carne-moida',
      name: 'Escondidinho de carne moída',
      ingredients: [
        '500 g de carne moída',
        '1 kg de batata ou mandioca',
        '1 xícara de leite',
        '2 xícaras de molho de tomate',
        '1 cebola e 2 dentes de alho picados',
        'queijo para gratinar',
      ],
      how: 'Cozinhe a batata ou a mandioca em água com sal até ficar macia e amasse com o leite. Refogue a cebola e o alho, doure a carne e junte o molho de tomate, deixando secar um pouco. Num refratário, faça camadas de purê, carne e purê, cubra com queijo e asse a 200 °C até gratinar.',
      photo: {
        src: '/images/o-que-fazer-com/escondidinho-de-carne-moida.jpg',
        alt: 'Refratário com purê de batata e carne moída refogada com tomate',
      },
      formIngredients: ['carne moída', 'batata', 'molho de tomate', 'queijo'],
    },
    {
      id: 'macarrao-a-bolonhesa',
      name: 'Macarrão à bolonhesa',
      ingredients: [
        '250 g de macarrão',
        '300 g de carne moída',
        '2 tomates picados e 2 colheres (sopa) de extrato de tomate',
        '1/2 cebola e 2 dentes de alho picados',
        '1 pitada de açúcar',
        'sal e queijo ralado',
      ],
      how: 'Refogue a cebola e o alho, doure a carne e junte o tomate, o extrato, o açúcar e 1 xícara de água. Cozinhe em fogo baixo por uns 15 minutos, até o molho engrossar. Cozinhe o macarrão em água com sal, escorra e misture ao molho. Sirva com queijo ralado.',
      tip: 'Uma caixinha de creme de leite no fim deixa o macarrão cremoso.',
      photo: {
        src: '/images/o-que-fazer-com/macarrao-a-bolonhesa.jpg',
        alt: 'Espaguete com molho de carne moída e tomate e um ovo frito por cima',
      },
      formIngredients: ['carne moída', 'macarrão', 'tomate', 'queijo ralado'],
    },
    {
      id: 'bolinho-de-carne',
      name: 'Bolinho de carne moída',
      ingredients: [
        '250 g de carne moída',
        '1 ovo',
        '1/2 cebola bem picada',
        '2 colheres (sopa) de farinha de trigo',
        'sal, pimenta-do-reino e cheiro-verde',
      ],
      how: 'Misture tudo com as mãos até a massa ficar firme e modele bolinhas ou discos achatados. Frite numa frigideira com um pouco de óleo, em fogo médio, virando até dourarem por fora e não ficarem rosados por dentro.',
      tip: 'No molho de tomate, os bolinhos viram almôndegas para o macarrão.',
      formIngredients: ['carne moída', 'ovo', 'cebola', 'farinha de trigo'],
    },
    {
      id: 'panqueca-de-carne-moida',
      name: 'Panqueca de carne moída',
      ingredients: [
        '2 ovos, 1 xícara de leite e 1 xícara de farinha de trigo',
        '400 g de carne moída refogada',
        '1 xícara de molho de tomate',
        '150 g de muçarela ralada',
      ],
      how: 'Bata os ovos, o leite, a farinha e uma pitada de sal até a massa ficar lisa. Faça discos finos numa frigideira antiaderente untada, dourando os dois lados. Recheie com a carne, enrole e arrume num refratário. Cubra com o molho e a muçarela e leve ao forno até derreter.',
      formIngredients: ['carne moída', 'ovo', 'leite', 'farinha de trigo'],
    },
    {
      id: 'pastel-de-forno',
      name: 'Pastel de forno',
      ingredients: [
        '2 xícaras de farinha de trigo',
        '1 ovo, e mais 1 gema para pincelar',
        '1/2 xícara de leite',
        '3 colheres (sopa) de óleo',
        '1/2 colher (chá) de sal e 1 de açúcar',
        '300 g de carne moída refogada com cebola',
      ],
      how: 'Misture a farinha, o sal e o açúcar e junte o ovo, o leite e o óleo até a massa soltar das mãos. Abra com o rolo, corte em círculos, recheie com a carne já fria e feche apertando a borda com um garfo. Pincele a gema e asse a 180 °C por cerca de 25 minutos, até dourar.',
      photo: {
        src: '/images/o-que-fazer-com/pastel-assado-de-carne.jpg',
        alt: 'Pastel de forno dourado cortado ao meio, com recheio de carne moída',
      },
      formIngredients: ['carne moída', 'farinha de trigo', 'ovo', 'cebola'],
    },
  ],
  extra: {
    id: 'para-a-semana',
    navLabel: 'Para a semana',
    title: 'Carne moída para a semana toda',
    intro: 'Comprou 1 kg de uma vez? Dá para adiantar o preparo:',
    items: [
      {
        name: 'Refogue tudo de uma vez',
        how: 'Faça a carne moída refogada com o quilo inteiro e divida em potes. Na geladeira, ela dura de 3 a 4 dias.',
      },
      {
        name: 'Congele em porções',
        how: 'Potes ou saquinhos de 250 a 300 g dão uma refeição. Ficam bons por 3 a 4 meses e descongelam na geladeira de um dia para o outro.',
      },
      {
        name: 'Um refogado, várias receitas',
        how: 'A mesma carne vira recheio de panqueca na segunda, molho de macarrão na quarta e escondidinho no sábado.',
      },
    ],
    formIngredients: ['carne moída', 'batata', 'macarrão', 'tomate'],
    ctaLabel: 'Gerar receita com carne moída',
  },
  faqTitle: 'Como guardar carne moída pronta',
  faq: [
    {
      question: 'Quanto tempo a carne moída cozida dura na geladeira?',
      answer: 'De 3 a 4 dias, num pote fechado. No congelador, fica boa por 3 a 4 meses.',
    },
    {
      question: 'Como esquentar sem ressecar?',
      answer:
        'Junte um pouco de água ou de molho de tomate e aqueça em fogo baixo, mexendo, até ficar bem quente por inteiro.',
    },
  ],
  faqFromUsda: true,
  related: ['frango-e-batata', 'arroz-que-sobrou'],
  ogImage: {
    src: '/images/o-que-fazer-com/og-carne-moida.jpg',
    alt: 'Escondidinho com purê de batata e carne moída refogada',
  },
};
