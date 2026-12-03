import type { Topic } from './types';

// Target search: "o que fazer com banana madura" (1,600 a month, +23% in 3 months). Avoiding waste is a top reason
// people use Chefinho. Recipes are hand-checked versions of liked or photographed Chefinho IA recipes.
export const bananaMadura: Topic = {
  slug: 'banana-madura',
  shortName: 'Banana madura',
  title: 'O que fazer com banana madura: 6 receitas simples',
  description:
    'Bananas passando do ponto? Veja 6 receitas simples, da panqueca com ovo ao bolo com aveia, ou diga o que tem em casa e o Chefinho IA monta a receita na hora.',
  eyebrow: 'Para não desperdiçar',
  h1: 'O que fazer com banana madura?',
  answer:
    'Banana madura vira panqueca, bolo, bolinho, doce de banana, banana caramelizada ou um creme gelado. Quanto mais pintada a casca, mais doce a fruta, e menos açúcar a receita precisa.',
  updatedAt: '2026-12-02',
  updatedAtLabel: '2 de dezembro de 2026',
  heroIngredients: ['banana madura', 'ovo', 'aveia'],
  heroCtaTitle: 'Tem mais alguma coisa em casa?',
  heroCtaLabel: 'Gerar receita com banana',
  dataFact:
    'Uma em cada quatro das 156 receitas com banana madura que o Chefinho IA já montou é panqueca, e 6 em cada 10 levam ovo.',
  recipesTitle: '6 receitas com banana madura',
  recipes: [
    {
      id: 'panqueca-de-banana',
      name: 'Panqueca de banana com ovo',
      ingredients: ['1 banana madura', '2 ovos', '1 pitada de canela', 'óleo ou manteiga para untar'],
      how: 'Amasse a banana com um garfo até virar um purê e misture os ovos e a canela. Numa frigideira antiaderente untada, em fogo médio-baixo, despeje porções pequenas. Vire quando a borda firmar e doure o outro lado.',
      tip: '2 colheres (sopa) de aveia deixam a massa mais firme e fácil de virar.',
      formIngredients: ['banana madura', 'ovo', 'canela'],
    },
    {
      id: 'bolo-de-banana-com-aveia',
      name: 'Bolo de banana com aveia',
      ingredients: [
        '3 bananas maduras',
        '2 ovos',
        '1/2 xícara de açúcar',
        '2 colheres (sopa) de óleo',
        '1/2 xícara de creme de leite',
        '1 xícara de aveia em flocos finos',
        '1 colher (sopa) de fermento em pó',
      ],
      how: 'Amasse as bananas e misture os ovos, o açúcar e o óleo. Junte o creme de leite e a aveia e, por último, o fermento. Despeje numa forma untada e asse a 180 °C por cerca de 35 minutos, até o palito sair limpo.',
      tip: 'O bolo fica úmido, quase cremoso por dentro. Espere amornar antes de desenformar.',
      formIngredients: ['banana madura', 'aveia', 'ovo', 'açúcar'],
    },
    {
      id: 'bolinho-de-banana-com-cacau',
      name: 'Bolinho de banana com cacau',
      ingredients: [
        '2 bananas maduras',
        '1 ovo',
        '2 colheres (sopa) de mel',
        '1 xícara de farinha de trigo',
        '1/2 xícara de açúcar',
        '2 colheres (sopa) de cacau em pó',
        '1 colher (chá) de fermento em pó',
      ],
      how: 'Amasse as bananas e misture o ovo e o mel. Em outra tigela, junte a farinha, o açúcar, o cacau e o fermento, e incorpore à banana sem bater demais. Distribua em forminhas de cupcake untadas e asse a 180 °C por 20 a 25 minutos, até o palito sair limpo.',
      photo: {
        src: '/images/o-que-fazer-com/bolinho-de-banana-com-cacau.jpg',
        alt: 'Bolinho de banana assado em forminha, ao lado de bananas, mel e cacau em pó',
      },
      formIngredients: ['banana madura', 'cacau em pó', 'mel', 'farinha de trigo'],
    },
    {
      id: 'doce-de-banana',
      name: 'Doce de banana cremoso',
      ingredients: [
        '4 bananas maduras em rodelas',
        '1 lata de leite condensado',
        '1 caixinha de creme de leite',
        '1 colher (sopa) de manteiga',
        'canela em pó',
      ],
      how: 'Derreta a manteiga numa panela e cozinhe as bananas por uns 5 minutos, mexendo, até amolecerem. Junte o leite condensado e mexa em fogo baixo até engrossar. Desligue, misture o creme de leite e polvilhe canela. Sirva morno ou gelado.',
      formIngredients: ['banana madura', 'leite condensado', 'creme de leite', 'canela'],
    },
    {
      id: 'banana-caramelizada',
      name: 'Banana caramelizada',
      ingredients: [
        '2 bananas maduras, mas firmes',
        '3 colheres (sopa) de açúcar',
        '1 colher (chá) de manteiga',
        'canela, se quiser',
      ],
      how: 'Corte as bananas em rodelas grossas. Numa frigideira antiaderente, derreta a manteiga com o açúcar em fogo médio até virar um caramelo claro. Doure as rodelas dos dois lados e polvilhe canela. Fica bom com sorvete, iogurte ou aveia.',
      formIngredients: ['banana madura', 'açúcar', 'manteiga', 'canela'],
    },
    {
      id: 'creme-gelado-de-banana',
      name: 'Creme gelado de banana',
      ingredients: [
        '4 bananas maduras em rodelas',
        '2 caixinhas de creme de leite gelado',
        '1 lata de leite condensado',
        '4 colheres (sopa) de leite em pó',
        'chocolate ou cacau em pó para polvilhar',
      ],
      how: 'Bata o creme de leite, o leite condensado e o leite em pó no liquidificador por 3 a 5 minutos, até engrossar. Em copos ou numa travessa, alterne camadas de banana e de creme, terminando com creme. Polvilhe chocolate e leve à geladeira por pelo menos 2 horas.',
      tip: 'Bolacha de maisena triturada no fundo dos copos deixa a sobremesa com cara de banoffee.',
      photo: {
        src: '/images/o-que-fazer-com/creme-gelado-de-banana.jpg',
        alt: 'Copos com camadas de banana em rodelas e creme branco, polvilhados com cacau',
      },
      formIngredients: ['banana madura', 'creme de leite', 'leite condensado', 'leite em pó'],
    },
  ],
  extra: {
    id: 'congelar',
    navLabel: 'Congelar',
    title: 'Como congelar banana madura',
    intro: 'Sem tempo de usar agora? Banana madura congela bem e serve depois para vitamina, bolo e panqueca.',
    items: [
      {
        name: 'Para vitamina e sorvete',
        how: 'Descasque, corte em rodelas e congele num saco ou pote fechado. Batida ainda congelada no liquidificador, ela vira um creme com textura de sorvete.',
      },
      {
        name: 'Para bolo e panqueca',
        how: 'Amasse antes de congelar, em porções do tamanho da receita. Descongele na geladeira e use também o líquido que ela soltar.',
      },
    ],
    formIngredients: ['banana congelada', 'leite', 'cacau em pó'],
    ctaLabel: 'Gerar receita com banana congelada',
  },
  faqTitle: 'Dúvidas sobre banana madura',
  faq: [
    {
      question: 'Banana com a casca preta ainda serve?',
      answer:
        'Serve, se a polpa não tiver mofo, vazamento ou cheiro de fermentado. É a melhor para bolo e panqueca, porque está mais doce.',
    },
    {
      question: 'Banana madura pode ir para a geladeira?',
      answer:
        'Pode. A casca escurece mais rápido no frio, mas a polpa amadurece mais devagar e dura alguns dias a mais.',
    },
  ],
  faqFromUsda: false,
  related: ['arroz-que-sobrou', 'carne-moida'],
  ogImage: {
    src: '/images/o-que-fazer-com/og-banana-madura.jpg',
    alt: 'Copos com camadas de banana e creme polvilhados com cacau',
  },
};
