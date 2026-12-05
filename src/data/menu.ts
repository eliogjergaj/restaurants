export type DietaryLabel = 'Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Signature'

export interface Dish {
  name: string
  italian?: string
  description: string
  price: number
  labels?: DietaryLabel[]
}

export interface MenuCategory {
  id: string
  label: string
  italian: string
  intro: string
  dishes: Dish[]
}

export const MENU: MenuCategory[] = [
  {
    id: 'antipasti',
    label: 'Antipasti',
    italian: 'Per cominciare',
    intro: 'Small plates to open the table, made for sharing.',
    dishes: [
      {
        name: 'Burrata Pugliese',
        description: 'Creamy burrata from Andria, heirloom tomatoes, basil oil, aged balsamic from Modena.',
        price: 16,
        labels: ['Vegetarian', 'Gluten-Free'],
      },
      {
        name: 'Carpaccio di Manzo',
        description: 'Thinly sliced Piedmontese beef, wild rocket, shaved Parmigiano Reggiano 24 months, lemon.',
        price: 19,
        labels: ['Gluten-Free'],
      },
      {
        name: 'Bruschetta al Pomodoro',
        description: 'Grilled sourdough, San Marzano tomatoes, garlic, oregano, Ligurian olive oil.',
        price: 11,
        labels: ['Vegan'],
      },
      {
        name: 'Fritto Misto di Mare',
        description: 'Lightly fried calamari, prawns and courgette, saffron aioli.',
        price: 21,
      },
    ],
  },
  {
    id: 'pasta',
    label: 'Pasta',
    italian: 'Fatta a mano',
    intro: 'Rolled by hand every morning in our pasta room.',
    dishes: [
      {
        name: 'Tagliatelle al Ragù',
        description: 'Egg tagliatelle, slow-cooked Bolognese ragù of beef and pork, Parmigiano Reggiano.',
        price: 22,
        labels: ['Signature'],
      },
      {
        name: 'Cacio e Pepe',
        description: 'Tonnarelli, Pecorino Romano DOP, toasted Tellicherry black pepper.',
        price: 19,
        labels: ['Vegetarian'],
      },
      {
        name: 'Spaghetti alle Vongole',
        description: 'Gragnano spaghetti, Venus clams, white wine, garlic, parsley, chilli.',
        price: 26,
      },
      {
        name: 'Risotto ai Funghi Porcini',
        description: 'Carnaroli rice, porcini mushrooms, thyme, aged Parmigiano, truffle butter.',
        price: 27,
        labels: ['Vegetarian', 'Gluten-Free'],
      },
    ],
  },
  {
    id: 'secondi',
    label: 'Main Courses',
    italian: 'Secondi',
    intro: 'Fire, patience and the finest Italian produce.',
    dishes: [
      {
        name: 'Bistecca alla Fiorentina',
        description: 'Dry-aged T-bone for two, grilled over oak, rosemary potatoes, salsa verde. Price per person.',
        price: 48,
        labels: ['Gluten-Free'],
      },
      {
        name: 'Branzino al Forno',
        description: 'Oven-roasted Mediterranean sea bass, fennel, Taggiasca olives, cherry tomatoes.',
        price: 34,
        labels: ['Gluten-Free'],
      },
      {
        name: 'Ossobuco alla Milanese',
        description: 'Braised veal shank, saffron risotto, gremolata.',
        price: 38,
        labels: ['Signature'],
      },
      {
        name: 'Melanzane alla Parmigiana',
        description: 'Layered aubergine, San Marzano tomato, fior di latte, basil.',
        price: 24,
        labels: ['Vegetarian'],
      },
    ],
  },
  {
    id: 'pizza',
    label: 'Pizza',
    italian: 'Dal forno a legna',
    intro: '48-hour fermented dough, baked at 450°C in our wood-fired oven.',
    dishes: [
      {
        name: 'Margherita DOP',
        description: 'San Marzano tomato, buffalo mozzarella DOP, basil, extra-virgin olive oil.',
        price: 15,
        labels: ['Vegetarian'],
      },
      {
        name: 'Prosciutto e Rucola',
        description: 'Fior di latte, Prosciutto di Parma 24 months, wild rocket, Parmigiano shavings.',
        price: 20,
      },
      {
        name: 'Tartufo Nero',
        description: 'White base, fior di latte, wild mushrooms, black truffle, thyme.',
        price: 26,
        labels: ['Vegetarian', 'Signature'],
      },
      {
        name: 'Diavola',
        description: 'San Marzano tomato, fior di latte, spicy Calabrian salami, Nduja, honey.',
        price: 18,
      },
    ],
  },
  {
    id: 'dolci',
    label: 'Desserts',
    italian: 'Dolci',
    intro: 'A sweet ending, the Italian way.',
    dishes: [
      {
        name: 'Tiramisù della Casa',
        description: 'Savoiardi, espresso, mascarpone cream, Valrhona cocoa.',
        price: 10,
        labels: ['Vegetarian', 'Signature'],
      },
      {
        name: 'Panna Cotta',
        description: 'Vanilla bean panna cotta, macerated strawberries, aged balsamic.',
        price: 9,
        labels: ['Vegetarian', 'Gluten-Free'],
      },
      {
        name: 'Cannoli Siciliani',
        description: 'Crisp shells, sheep ricotta, candied orange, Bronte pistachio.',
        price: 10,
        labels: ['Vegetarian'],
      },
      {
        name: 'Affogato al Caffè',
        description: 'Fior di latte gelato drowned in a double ristretto.',
        price: 8,
        labels: ['Vegetarian', 'Gluten-Free'],
      },
    ],
  },
  {
    id: 'bevande',
    label: 'Drinks',
    italian: 'Da bere',
    intro: 'Aperitivi, Italian wines and classic cocktails.',
    dishes: [
      {
        name: 'Aperol Spritz',
        description: 'Aperol, Prosecco Superiore DOCG, soda, orange.',
        price: 12,
        labels: ['Vegan'],
      },
      {
        name: 'Negroni Classico',
        description: 'Gin, Campari, sweet vermouth, orange zest. Stirred, never shaken.',
        price: 14,
        labels: ['Vegan'],
      },
      {
        name: 'Brunello di Montalcino',
        description: 'Tuscany, 2018. Sangiovese with notes of cherry, leather and tobacco. Per glass.',
        price: 18,
      },
      {
        name: 'Limonata della Casa',
        description: 'House-pressed Amalfi lemons, mint, sparkling water. Alcohol-free.',
        price: 7,
        labels: ['Vegan', 'Gluten-Free'],
      },
    ],
  },
]
