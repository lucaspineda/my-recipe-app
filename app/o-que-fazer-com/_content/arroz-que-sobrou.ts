import type { Topic } from './types';

// Target search: "o que fazer com arroz que sobrou" (590 a month), also "sobra de arroz". The most winnable topic in
// the SEO audit. Links to /sobras-da-ceia and back, so the two pages don't compete for the same search.
// Recipes are hand-checked versions of liked or photographed Chefinho IA recipes.
export const arrozQueSobrou: Topic = {
  slug: 'arroz-que-sobrou',
  shortName: 'Arroz que sobrou',
  title: 'O que fazer com arroz que sobrou: 6 receitas fáceis',
  description:
    'Sobrou arroz? Veja 6 receitas fáceis com arroz cozido, do bolinho ao baião de dois, ou diga o que mais tem em casa e o Chefinho IA monta a receita na hora.',
  eyebrow: 'Sobras',
  h1: 'O que fazer com arroz que sobrou?',
  answer:
    'Arroz que sobrou vira bolinho, torta, arroz de forno, arroz cremoso, baião de dois ou salada. O arroz que passou a noite na geladeira é o melhor para isso, porque os grãos ficam mais firmes e não empapam.',
  updatedAt: '2026-12-02',
  updatedAtLabel: '2 de dezembro de 2026',
  heroIngredients: ['arroz cozido', 'ovo', 'queijo ralado'],
  heroCtaTitle: 'Tem mais alguma coisa na geladeira?',
  heroCtaLabel: 'Gerar receita com arroz',
  dataFact:
    'Metade das 169 receitas que o Chefinho IA já montou com arroz cozido leva ovo, e mais de um terço leva queijo.',
  recipesTitle: '6 receitas com arroz que sobrou',
  recipes: [
    {
      id: 'bolinho-de-arroz',
      name: 'Bolinho de arroz',
      ingredients: [
        '2 xícaras de arroz cozido',
        '1 ovo',
        '3 colheres (sopa) de queijo ralado',
        '2 colheres (sopa) de cheiro-verde picado',
        '3 a 4 colheres (sopa) de farinha de trigo',
        'sal e óleo para fritar',
      ],
      how: 'Amasse o arroz com um garfo e misture o ovo, o queijo e o cheiro-verde. Junte a farinha aos poucos, até a massa dar liga e não grudar nas mãos. Modele com duas colheres e frite em óleo quente até dourar. Na air fryer, pincele um pouco de óleo e asse a 200 °C, virando na metade.',
      tip: 'Calabresa picada, milho e ervilha também vão na massa, como na foto.',
      photo: {
        src: '/images/o-que-fazer-com/bolinho-de-arroz.jpg',
        alt: 'Bolinhos de arroz achatados e dourados com rodelas de calabresa, milho e ervilha',
      },
      formIngredients: ['arroz cozido', 'ovo', 'queijo ralado', 'farinha de trigo'],
    },
    {
      id: 'torta-de-arroz',
      name: 'Torta de arroz',
      ingredients: [
        '2 xícaras de arroz cozido',
        '3 ovos',
        '2 colheres (sopa) de amido de milho',
        '200 g de calabresa picada',
        '2 tomates sem sementes, picados',
        '1/2 cebola picada',
        'sal, pimenta-do-reino e azeite',
      ],
      how: 'Refogue a cebola num fio de azeite, junte a calabresa e depois o tomate. Numa tigela, misture o arroz, os ovos, o amido de milho, sal e pimenta, e acrescente o refogado. Espalhe numa forma untada e asse a 180 °C por cerca de 30 minutos, até dourar.',
      tip: 'Sem calabresa, use presunto, frango desfiado ou só legumes.',
      formIngredients: ['arroz cozido', 'ovo', 'calabresa', 'tomate'],
    },
    {
      id: 'arroz-de-forno',
      name: 'Arroz de forno',
      ingredients: [
        '3 xícaras de arroz cozido',
        '300 g de frango desfiado ou da carne que sobrou',
        '1 caixinha de creme de leite',
        '1 tomate picado',
        '1 cebola e 2 dentes de alho picados',
        '150 g de muçarela ralada',
      ],
      how: 'Refogue a cebola e o alho, junte o tomate e cozinhe até formar um molho. Acrescente o frango, o arroz e o creme de leite e acerte o sal. Passe para um refratário, cubra com a muçarela e leve ao forno a 200 °C até o queijo derreter e dourar.',
      tip: 'Milho, ervilha e azeitona entram bem no meio do arroz.',
      formIngredients: ['arroz cozido', 'frango desfiado', 'creme de leite', 'muçarela'],
    },
    {
      id: 'arroz-cremoso',
      name: 'Arroz cremoso',
      ingredients: [
        '2 xícaras de arroz cozido',
        '1/2 caixinha de creme de leite ou 1/2 xícara de leite',
        '1/2 xícara de queijo ralado',
        '1/2 cebola e 1 dente de alho picados',
        'para acompanhar: linguiça, frango, brócolis ou ovo frito',
      ],
      how: 'Refogue a cebola e o alho, junte o arroz e o creme de leite e mexa em fogo baixo por uns 5 minutos, até ficar cremoso. Se secar, pingue um pouco de água ou leite. Desligue, misture o queijo e sirva com o acompanhamento.',
      photo: {
        src: '/images/o-que-fazer-com/arroz-cremoso.jpg',
        alt: 'Arroz cremoso com queijo ralado, rodelas de linguiça e dois ovos fritos por cima',
      },
      formIngredients: ['arroz cozido', 'creme de leite', 'queijo ralado', 'linguiça'],
    },
    {
      id: 'baiao-de-dois',
      name: 'Baião de dois rápido',
      ingredients: [
        '1 xícara de arroz cozido',
        '1 xícara de feijão cozido, com um pouco do caldo',
        '200 g de carne picada ou moída',
        '150 g de queijo coalho ou muçarela em cubos',
        '1/2 cebola, 2 dentes de alho e 1/4 de pimentão',
        'coentro ou cheiro-verde',
      ],
      how: 'Numa frigideira grande, refogue a cebola, o alho e o pimentão. Doure a carne e tempere com sal. Junte o feijão e o arroz e mexa até esquentar bem. Desligue, misture o queijo e termine com coentro.',
      tip: 'É a receita para quando sobram o arroz e o feijão juntos.',
      formIngredients: ['arroz cozido', 'feijão cozido', 'carne moída', 'queijo coalho'],
    },
    {
      id: 'salada-de-arroz',
      name: 'Salada de arroz',
      ingredients: [
        '2 xícaras de arroz cozido, frio',
        '1/2 pé de alface em tiras',
        '200 g de queijo minas em cubos',
        '1/2 caixinha de creme de leite',
        'suco de 1 limão, sal e azeite',
      ],
      how: 'Numa tigela, misture o arroz frio, a alface e o queijo. À parte, mexa o creme de leite com o suco de limão, sal e um fio de azeite. Junte o molho à salada e leve à geladeira por 30 minutos antes de servir.',
      tip: 'Cenoura ralada, milho e atum deixam a salada mais completa.',
      photo: {
        src: '/images/o-que-fazer-com/salada-de-arroz.jpg',
        alt: 'Salada de arroz com alface, cubos de queijo branco e molho cremoso por cima',
      },
      formIngredients: ['arroz cozido', 'alface', 'queijo minas', 'limão'],
    },
  ],
  extra: {
    id: 'feijao-que-sobrou',
    navLabel: 'Feijão',
    title: 'E o feijão que sobrou?',
    intro:
      'Feijão cozido dura de 3 a 4 dias na geladeira, como o arroz. Além do baião de dois, ele rende estes pratos:',
    items: [
      {
        name: 'Feijão tropeiro',
        how: 'Escorra o feijão e misture numa frigideira com bacon ou linguiça frita, ovos mexidos e couve refogada. Termine com farinha de mandioca, aos poucos, até o ponto que você gosta.',
      },
      {
        name: 'Tutu de feijão',
        how: 'Bata o feijão com o caldo no liquidificador e leve ao fogo com alho refogado. Junte farinha de mandioca aos poucos, mexendo sempre, até engrossar.',
      },
      {
        name: 'Sopa de feijão',
        how: 'Bata o feijão com água ou caldo, deixe ferver e junte macarrão pequeno ou legumes picados. Cozinhe até o macarrão ficar macio.',
      },
    ],
    formIngredients: ['feijão cozido', 'ovo', 'farinha de mandioca', 'couve'],
    ctaLabel: 'Gerar receita com feijão',
  },
  faqTitle: 'Como guardar o arroz que sobrou',
  faq: [
    {
      question: 'Quanto tempo o arroz cozido dura na geladeira?',
      answer: 'De 3 a 4 dias, num pote fechado. No congelador, fica bom por 3 a 4 meses.',
    },
    {
      question: 'Quanto tempo o arroz pode ficar fora da geladeira?',
      answer:
        'Até 2 horas depois de pronto, ou 1 hora se o dia estiver acima de 32 °C. Para esfriar mais rápido, espalhe o arroz num pote raso antes de guardar.',
    },
    {
      question: 'Como esquentar o arroz que sobrou?',
      answer:
        'Pingue um pouco de água, tampe e aqueça no micro-ondas ou na panela até ficar bem quente por inteiro. No micro-ondas, mexa na metade do tempo.',
    },
  ],
  faqFromUsda: true,
  related: ['sobras-da-ceia', 'frango-desfiado', 'banana-madura'],
  ogImage: {
    src: '/images/o-que-fazer-com/og-arroz-que-sobrou.jpg',
    alt: 'Bolinhos de arroz dourados com calabresa, milho e ervilha',
  },
};
