import type { L } from '../i18n/lang'

export type DietaryLabel = 'Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Signature'

export interface Dish {
  /** Dish names are Italian and identical in every language. */
  name: string
  description: L
  price: number
  labels?: DietaryLabel[]
}

export interface MenuCategory {
  id: string
  label: L
  /** Italian subtitle, shown in every language. */
  italian: string
  intro: L
  dishes: Dish[]
}

export const MENU: MenuCategory[] = [
  {
    id: 'antipasti',
    label: { sq: 'Antipasta', en: 'Antipasti' },
    italian: 'Per cominciare',
    intro: {
      sq: 'Pjata të vogla për të hapur tryezën, të bëra për t’u ndarë.',
      en: 'Small plates to open the table, made for sharing.',
    },
    dishes: [
      {
        name: 'Burrata Pugliese',
        description: {
          sq: 'Burrata kremoze nga Andria, domate të varieteteve tradicionale, vaj borziloku, uthull balsamike e vjetëruar nga Modena.',
          en: 'Creamy burrata from Andria, heirloom tomatoes, basil oil, aged balsamic from Modena.',
        },
        price: 16,
        labels: ['Vegetarian', 'Gluten-Free'],
      },
      {
        name: 'Carpaccio di Manzo',
        description: {
          sq: 'Mish viçi piemontez i prerë hollë, rukolë e egër, Parmigiano Reggiano 24 muajsh, limon.',
          en: 'Thinly sliced Piedmontese beef, wild rocket, shaved Parmigiano Reggiano 24 months, lemon.',
        },
        price: 19,
        labels: ['Gluten-Free'],
      },
      {
        name: 'Bruschetta al Pomodoro',
        description: {
          sq: 'Bukë me maja natyrale e pjekur në skarë, domate San Marzano, hudhër, rigon, vaj ulliri nga Liguria.',
          en: 'Grilled sourdough, San Marzano tomatoes, garlic, oregano, Ligurian olive oil.',
        },
        price: 11,
        labels: ['Vegan'],
      },
      {
        name: 'Fritto Misto di Mare',
        description: {
          sq: 'Kallamarë, karkaleca dhe kungulleshka të skuqura lehtë, aioli me shafran.',
          en: 'Lightly fried calamari, prawns and courgette, saffron aioli.',
        },
        price: 21,
      },
    ],
  },
  {
    id: 'pasta',
    label: { sq: 'Pasta', en: 'Pasta' },
    italian: 'Fatta a mano',
    intro: {
      sq: 'E hapur me dorë çdo mëngjes në dhomën tonë të pastës.',
      en: 'Rolled by hand every morning in our pasta room.',
    },
    dishes: [
      {
        name: 'Tagliatelle al Ragù',
        description: {
          sq: 'Tagliatelle me vezë, ragù bolonjez me mish viçi dhe derri i gatuar ngadalë, Parmigiano Reggiano.',
          en: 'Egg tagliatelle, slow-cooked Bolognese ragù of beef and pork, Parmigiano Reggiano.',
        },
        price: 22,
        labels: ['Signature'],
      },
      {
        name: 'Cacio e Pepe',
        description: {
          sq: 'Tonnarelli, Pecorino Romano DOP, piper i zi Tellicherry i thekur.',
          en: 'Tonnarelli, Pecorino Romano DOP, toasted Tellicherry black pepper.',
        },
        price: 19,
        labels: ['Vegetarian'],
      },
      {
        name: 'Spaghetti alle Vongole',
        description: {
          sq: 'Spageti nga Gragnano, guaska Venus, verë e bardhë, hudhër, majdanoz, djegës.',
          en: 'Gragnano spaghetti, Venus clams, white wine, garlic, parsley, chilli.',
        },
        price: 26,
      },
      {
        name: 'Risotto ai Funghi Porcini',
        description: {
          sq: 'Oriz Carnaroli, kërpudha porcini, trumzë, Parmigiano i vjetëruar, gjalpë me tartuf.',
          en: 'Carnaroli rice, porcini mushrooms, thyme, aged Parmigiano, truffle butter.',
        },
        price: 27,
        labels: ['Vegetarian', 'Gluten-Free'],
      },
    ],
  },
  {
    id: 'secondi',
    label: { sq: 'Pjata Kryesore', en: 'Main Courses' },
    italian: 'Secondi',
    intro: {
      sq: 'Zjarr, durim dhe produktet më të mira italiane.',
      en: 'Fire, patience and the finest Italian produce.',
    },
    dishes: [
      {
        name: 'Bistecca alla Fiorentina',
        description: {
          sq: 'T-bone i maturuar për dy persona, i pjekur në zjarr me dru lisi, patate me rozmarinë, salsa verde. Çmimi për person.',
          en: 'Dry-aged T-bone for two, grilled over oak, rosemary potatoes, salsa verde. Price per person.',
        },
        price: 48,
        labels: ['Gluten-Free'],
      },
      {
        name: 'Branzino al Forno',
        description: {
          sq: 'Levrek mesdhetar i pjekur në furrë, finok, ullinj Taggiasca, domate qershi.',
          en: 'Oven-roasted Mediterranean sea bass, fennel, Taggiasca olives, cherry tomatoes.',
        },
        price: 34,
        labels: ['Gluten-Free'],
      },
      {
        name: 'Ossobuco alla Milanese',
        description: {
          sq: 'Kërci viçi i zier ngadalë, rizoto me shafran, gremolata.',
          en: 'Braised veal shank, saffron risotto, gremolata.',
        },
        price: 38,
        labels: ['Signature'],
      },
      {
        name: 'Melanzane alla Parmigiana',
        description: {
          sq: 'Shtresa patëllxhani, domate San Marzano, fior di latte, borzilok.',
          en: 'Layered aubergine, San Marzano tomato, fior di latte, basil.',
        },
        price: 24,
        labels: ['Vegetarian'],
      },
    ],
  },
  {
    id: 'pizza',
    label: { sq: 'Pica', en: 'Pizza' },
    italian: 'Dal forno a legna',
    intro: {
      sq: 'Brumë i fermentuar 48 orë, i pjekur në 450°C në furrën tonë me dru.',
      en: '48-hour fermented dough, baked at 450°C in our wood-fired oven.',
    },
    dishes: [
      {
        name: 'Margherita DOP',
        description: {
          sq: 'Domate San Marzano, mocarelë bualli DOP, borzilok, vaj ulliri ekstra i virgjër.',
          en: 'San Marzano tomato, buffalo mozzarella DOP, basil, extra-virgin olive oil.',
        },
        price: 15,
        labels: ['Vegetarian'],
      },
      {
        name: 'Prosciutto e Rucola',
        description: {
          sq: 'Fior di latte, Prosciutto di Parma 24 muajsh, rukolë e egër, ashkla Parmigiano.',
          en: 'Fior di latte, Prosciutto di Parma 24 months, wild rocket, Parmigiano shavings.',
        },
        price: 20,
      },
      {
        name: 'Tartufo Nero',
        description: {
          sq: 'Bazë e bardhë, fior di latte, kërpudha të egra, tartuf i zi, trumzë.',
          en: 'White base, fior di latte, wild mushrooms, black truffle, thyme.',
        },
        price: 26,
        labels: ['Vegetarian', 'Signature'],
      },
      {
        name: 'Diavola',
        description: {
          sq: 'Domate San Marzano, fior di latte, sallam pikant kalabrez, ’nduja, mjaltë.',
          en: 'San Marzano tomato, fior di latte, spicy Calabrian salami, ’nduja, honey.',
        },
        price: 18,
      },
    ],
  },
  {
    id: 'dolci',
    label: { sq: 'Ëmbëlsira', en: 'Desserts' },
    italian: 'Dolci',
    intro: {
      sq: 'Një mbyllje e ëmbël, sipas mënyrës italiane.',
      en: 'A sweet ending, the Italian way.',
    },
    dishes: [
      {
        name: 'Tiramisù della Casa',
        description: {
          sq: 'Savoiardi, espresso, krem mascarpone, kakao Valrhona.',
          en: 'Savoiardi, espresso, mascarpone cream, Valrhona cocoa.',
        },
        price: 10,
        labels: ['Vegetarian', 'Signature'],
      },
      {
        name: 'Panna Cotta',
        description: {
          sq: 'Panna cotta me vanilje, luleshtrydhe të marinuara, uthull balsamike e vjetëruar.',
          en: 'Vanilla bean panna cotta, macerated strawberries, aged balsamic.',
        },
        price: 9,
        labels: ['Vegetarian', 'Gluten-Free'],
      },
      {
        name: 'Cannoli Siciliani',
        description: {
          sq: 'Guaska krokante, rikota deleje, portokall i kandisur, fëstëk nga Bronte.',
          en: 'Crisp shells, sheep ricotta, candied orange, Bronte pistachio.',
        },
        price: 10,
        labels: ['Vegetarian'],
      },
      {
        name: 'Affogato al Caffè',
        description: {
          sq: 'Akullore fior di latte e mbuluar me një ristretto të dyfishtë.',
          en: 'Fior di latte gelato drowned in a double ristretto.',
        },
        price: 8,
        labels: ['Vegetarian', 'Gluten-Free'],
      },
    ],
  },
  {
    id: 'bevande',
    label: { sq: 'Pije', en: 'Drinks' },
    italian: 'Da bere',
    intro: {
      sq: 'Aperitivë, verëra italiane dhe kokteje klasike.',
      en: 'Aperitivi, Italian wines and classic cocktails.',
    },
    dishes: [
      {
        name: 'Aperol Spritz',
        description: {
          sq: 'Aperol, Prosecco Superiore DOCG, sodë, portokall.',
          en: 'Aperol, Prosecco Superiore DOCG, soda, orange.',
        },
        price: 12,
        labels: ['Vegan'],
      },
      {
        name: 'Negroni Classico',
        description: {
          sq: 'Xhin, Campari, vermut i ëmbël, lëkurë portokalli. I përzier, kurrë i tundur.',
          en: 'Gin, Campari, sweet vermouth, orange zest. Stirred, never shaken.',
        },
        price: 14,
        labels: ['Vegan'],
      },
      {
        name: 'Brunello di Montalcino',
        description: {
          sq: 'Toskanë, 2018. Sangiovese me nota qershie, lëkure dhe duhani. Për gotë.',
          en: 'Tuscany, 2018. Sangiovese with notes of cherry, leather and tobacco. Per glass.',
        },
        price: 18,
      },
      {
        name: 'Limonata della Casa',
        description: {
          sq: 'Limonë Amalfi të shtrydhur në shtëpi, mendër, ujë me gaz. Pa alkool.',
          en: 'House-pressed Amalfi lemons, mint, sparkling water. Alcohol-free.',
        },
        price: 7,
        labels: ['Vegan', 'Gluten-Free'],
      },
    ],
  },
]
