import type { Topic } from './types';

// Target search: "receita com frango e batata" (1,300 a month). The first combination page ("tenho X e Y"), which is
// how the recipe form works. Recipes are hand-checked versions of liked or photographed Chefinho IA recipes.
export const frangoEBatata: Topic = {
  slug: 'frango-e-batata',
  shortName: 'Frango e batata',
  title: 'Receitas com frango e batata: 6 ideias fáceis',
  description:
    'Tem frango e batata? Veja 6 receitas fáceis, do frango assado com batatas ao escondidinho, ou diga o que mais tem em casa e o Chefinho IA monta a receita.',
  eyebrow: 'Combinação',
  h1: 'O que fazer com frango e batata?',
  answer:
    'Frango e batata viram frango assado com batatas, frango ao molho, frango cremoso, escondidinho, batata recheada ou sopa. Quase todas essas receitas cabem numa assadeira ou numa panela só.',
  updatedAt: '2026-12-02',
  updatedAtLabel: '2 de dezembro de 2026',
  heroIngredients: ['frango', 'batata', 'cebola'],
  heroCtaTitle: 'Tem mais algum ingrediente?',
  heroCtaLabel: 'Gerar receita com frango e batata',
  dataFact:
    'Das 173 receitas de frango com batata que o Chefinho IA já montou, 4 em cada 10 levam creme de leite, e mais de um quarto vem com arroz.',
  recipesTitle: '6 receitas com frango e batata',
  recipes: [
    {
      id: 'frango-assado-com-batatas',
      name: 'Frango assado com batatas',
      ingredients: [
        '4 filés de peito de frango',
        '4 batatas médias em pedaços de uns 3 cm',
        '3 dentes de alho amassados',
        'suco de 1 limão',
        '1 colher (chá) de páprica',
        'sal, azeite e alecrim, se tiver',
      ],
      how: 'Tempere o frango com o alho, o limão, a páprica e sal. Espalhe as batatas numa assadeira, regue com azeite, salgue e asse a 200 °C por 15 minutos. Junte o frango e asse por mais 25 a 30 minutos, até ele dourar e a batata ficar macia.',
      tip: 'Com coxa e sobrecoxa, que demoram mais, tudo vai junto para o forno e assa em cerca de 1 hora.',
      photo: {
        src: '/images/o-que-fazer-com/frango-assado-com-batatas.jpg',
        alt: 'Filés de peito de frango assados com alecrim e alho sobre batatas e legumes em cubos, na assadeira',
      },
      formIngredients: ['frango', 'batata', 'alho', 'limão'],
    },
    {
      id: 'frango-ao-molho-com-batatas',
      name: 'Frango ao molho com batatas',
      ingredients: [
        '500 g de peito ou sobrecoxa sem osso, em cubos',
        '3 batatas em cubos',
        '500 g de molho de tomate',
        '1 cebola e 2 dentes de alho picados',
        'sal e cheiro-verde',
      ],
      how: 'Doure o frango temperado com sal numa panela com um fio de óleo. Junte a cebola e o alho, depois o molho de tomate e as batatas, e complete com água até quase cobrir. Tampe e cozinhe em fogo médio por uns 20 minutos, até a batata ficar macia. Termine com cheiro-verde e sirva com arroz.',
      tip: 'Na panela de pressão, fica pronto em uns 10 minutos depois que pegar pressão.',
      photo: {
        src: '/images/o-que-fazer-com/frango-ao-molho-com-batatas.jpg',
        alt: 'Cubos de frango ao molho de tomate com batatas, servidos com arroz branco',
      },
      formIngredients: ['frango', 'batata', 'molho de tomate', 'cebola'],
    },
    {
      id: 'frango-cremoso-com-batatas',
      name: 'Frango cremoso com batatas',
      ingredients: [
        '500 g de peito de frango em cubos',
        '4 batatas em cubos de 2 cm',
        '1 caixinha de creme de leite',
        '1 cebola pequena e 2 dentes de alho picados',
        '1 colher (chá) de páprica doce',
        'sal e salsinha',
      ],
      how: 'Cozinhe as batatas em água com sal até ficarem macias, mas firmes, e escorra. Tempere o frango com sal e páprica e doure numa frigideira grande. Junte a cebola e o alho, depois as batatas e o creme de leite. Desligue assim que esquentar e termine com salsinha.',
      tip: 'Um pouco de requeijão ou queijo ralado no fim deixa o molho mais encorpado.',
      formIngredients: ['frango', 'batata', 'creme de leite', 'cebola'],
    },
    {
      id: 'escondidinho-de-frango-com-batata',
      name: 'Escondidinho de frango com purê de batata',
      ingredients: [
        '500 g de filé de frango',
        '800 g de batata',
        '1/2 xícara de leite e 2 colheres (sopa) de manteiga',
        '1/2 cebola e 2 dentes de alho picados',
        '1 tomate picado',
        'queijo ralado para gratinar',
      ],
      how: 'Cozinhe o frango em água com sal e desfie. Cozinhe as batatas, amasse ainda quentes e misture o leite e a manteiga. Refogue a cebola, o alho e o tomate e junte o frango. Num refratário, monte purê, frango e purê, cubra com queijo e leve ao forno a 200 °C até dourar.',
      formIngredients: ['frango', 'batata', 'leite', 'queijo'],
    },
    {
      id: 'batata-recheada-com-frango',
      name: 'Batata recheada com frango',
      ingredients: [
        '2 batatas grandes',
        '1 xícara de frango desfiado',
        '2 colheres (sopa) de requeijão',
        '100 g de muçarela ou queijo prato',
      ],
      how: 'Fure as batatas com um garfo e cozinhe no micro-ondas em potência alta por 8 a 12 minutos, virando na metade, até ficarem macias. Corte uma tampa, tire parte do miolo e misture com o frango e o requeijão. Recheie, cubra com o queijo e volte ao micro-ondas ou ao forno até derreter.',
      formIngredients: ['batata', 'frango desfiado', 'requeijão', 'queijo'],
    },
    {
      id: 'sopa-de-batata-com-frango',
      name: 'Sopa cremosa de batata com frango',
      ingredients: [
        '4 batatas em cubos',
        '300 g de frango cozido e desfiado',
        '1 cebola e 2 dentes de alho picados',
        '1,5 litro de água',
        'sal e cebolinha',
      ],
      how: 'Refogue a cebola e o alho, junte as batatas, a água e sal e cozinhe até a batata desmanchar no garfo. Espere amornar e bata no liquidificador. Volte à panela com o frango, deixe ferver por alguns minutos e termine com cebolinha.',
      formIngredients: ['batata', 'frango desfiado', 'cebola', 'cebolinha'],
    },
  ],
  faqTitle: 'Dúvidas sobre frango com batata',
  faq: [
    {
      question: 'Precisa cozinhar a batata antes de assar com o frango?',
      answer:
        'Com coxa e sobrecoxa, não precisa. Os dois vão juntos para o forno e ficam prontos em cerca de 1 hora a 200 °C. O peito assa mais rápido, então ponha a batata no forno 15 minutos antes dele.',
    },
    {
      question: 'Quanto tempo dura frango com batata na geladeira?',
      answer:
        'De 3 a 4 dias, num pote fechado. Na hora de comer, aqueça até ficar bem quente por inteiro.',
    },
  ],
  faqFromUsda: true,
  related: ['frango-desfiado', 'carne-moida'],
  ogImage: {
    src: '/images/o-que-fazer-com/og-frango-e-batata.jpg',
    alt: 'Peito de frango assado sobre batatas na assadeira',
  },
};
