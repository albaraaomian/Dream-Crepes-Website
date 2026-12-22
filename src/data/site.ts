/**
 * All business-specific content for Dream Crepes.
 * Colors and fonts are the Theme block at the top of src/styles.css.
 */

export type MenuItemInput = {
  id: string;
  name: string;
  description: string;
  /** Price in cents. null means the price is not listed. */
  price: number | null;
  inStock: boolean;
  image: string;
  featured?: boolean;
  badge?: string;
  /** When true, the price is shown as "from $X". */
  from?: boolean;
};

export type MenuCategory = {
  name: string;
  /** Optional note shown once under the category heading. */
  description?: string;
  items: MenuItemInput[];
};

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
};

const pageTitle = "Dream Crepes | Crêpes, Waffles & Desserts in Dearborn, MI";

export const site = {
  name: "Dream Crepes",
  pageTitle,
  tagline: "Crêpes, waffles, mini pancakes, açaí bowls and mojitos",
  cuisine: "Desserts",
  priceRange: "$$",
  logo: "/logo.png",
  favicon: "/favicon.png",
  address: "10405 Ford Rd Unit D, Dearborn, MI 48126",
  phone: "(313) 853-6667",
  /** Text shown for the schedule. The open/closed dot uses timezone, openHour, and closeHour. */
  hours: "Every day, 4 PM to 2 AM",
  timezone: "America/Detroit",
  /**
   * 24-hour local time. closeHour can be earlier than openHour for overnight hours
   * (open 4 PM, close 2 AM).
   */
  openHour: 16,
  closeHour: 2,
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  orderLink: "https://www.doordash.com/store/dream-crepes-dearborn-52803543/124060348/?pickup=true",
  orderLabel: "Order on DoorDash",
  /** Empty string hides Instagram links in the header, footer, and structured data. */
  instagram: "https://www.instagram.com/dreamcrepeco",
  feeNotice: "",
  cartNote:
    "Preview cart only. Items are not sent to the order link. Choose them again there. Final prices and availability are confirmed at checkout.",
  hero: {
    eyebrow: "DEARBORN, MICHIGAN",
    lead: "Late-night sweets from",
    image: "/photos/mojitos.jpg",
    imageAlt: "Pomegranate Dusk, Blue Horizon, and Midnight Blue mojitos from Dream Crepes",
    stamp: ["LATE", "NIGHT", "SWEETS"],
  },
  promises: [
    "Crêpes in three styles",
    "Waffles, mini pancakes, and bowls",
    "Open every day until 2 AM",
  ],
  copy: {
    featuredEyebrow: "FAVORITES",
    featuredHeading: "Tonight's favorites.",
    galleryEyebrow: "PHOTOS",
    galleryHeading: "As they look on the table.",
    menuEyebrow: "MENU",
    menuHeading: "The late-night menu.",
    menuIntro: "Crêpes, waffles, mini pancakes, bowls, fruit cakes, cheesecakes, and mojitos.",
    orderingEyebrow: "ORDERING",
    orderingHeading: "Order ahead.",
    orderingIntro: "Orders are placed on DoorDash.",
    visitEyebrow: "VISIT",
    visitHeading: "Find us in Dearborn.",
    lastCallEyebrow: "SEE YOU SOON",
    lastCallHeading: "Open every night until 2\u00A0AM.",
  },
  /** DoorDash featured row, in the order shown on the store page. */
  featuredIds: [
    "nutella-and-fruits-crepe",
    "kinder-crepe",
    "classic-acai",
    "biscoff-crepe",
    "pizookie",
    "dubai-crepe",
  ],
  gallery: [
    { src: "/photos/nutella-and-fruits-crepe.jpg", alt: "Nutella and Fruits Crêpe on a black plate", caption: "Nutella and Fruits" },
    { src: "/photos/dubai-crepe.jpg", alt: "Dubai Crêpe with pistachio and chocolate swirl", caption: "Dubai Crêpe" },
    { src: "/photos/kinder-crepe.jpg", alt: "Kinder Crêpe", caption: "Kinder Crêpe" },
    { src: "/photos/biscoff-crepe.jpg", alt: "Biscoff Crêpe", caption: "Biscoff Crêpe" },
    { src: "/photos/classic-acai.jpg", alt: "Classic Açaí bowl", caption: "Classic Açaí" },
    { src: "/photos/fruit-cakes.jpg", alt: "Fruit cakes on a plate", caption: "Fruit cakes" },
    { src: "/photos/cheesecakes.jpg", alt: "Biscoff, Fruity Pebbles, Cookie Monster, and Dubai cheesecakes", caption: "Cheesecakes" },
  ] satisfies Photo[],
  visitPhotos: {
    storefront: { src: "/photos/mojitos.jpg", alt: "Pomegranate Dusk, Blue Horizon, and Midnight Blue mojitos at Dream Crepes" },
    interior: { src: "/photos/fruit-cakes.jpg", alt: "Fruit cakes on a plate at Dream Crepes" },
  },
  menu: [
    {
      name: "Crêpes",
      description: "Each crêpe comes as Sushi-Roll, Fettuccine, or Flat style.",
      items: [
        {
          id: "classic-crepe",
          name: "Classic Crêpe",
          description: "Thin pancake with a Latin-American twist on a French classic.",
          price: 1199,
          inStock: true,
          image: "",
        },
        {
          id: "golden-crepe",
          name: "The Golden Crêpe",
          description: "Honey and caramel.",
          price: 1299,
          inStock: true,
          image: "",
        },
        {
          id: "nutella-and-fruits-crepe",
          name: "Nutella and Fruits Crêpe",
          description:
            "Nutella paired with assorted fruits. Available in sushi-roll, fettuccine, or flat crêpe.",
          price: 1399,
          inStock: true,
          image: "/photos/nutella-and-fruits-crepe.jpg",
          featured: true,
          badge: "FAVORITE",
        },
        {
          id: "kinder-crepe",
          name: "Kinder Crêpe",
          description: "Thin pancake with chocolate filling. Choice of sushi-roll, fettuccine, or flat style.",
          price: 1399,
          inStock: true,
          image: "/photos/kinder-crepe.jpg",
          featured: true,
          badge: "FAVORITE",
        },
        {
          id: "ferrero-rocher-crepe",
          name: "Ferrero Rocher Crêpe",
          description: "Chocolate hazelnut filling.",
          price: 1399,
          inStock: true,
          image: "",
        },
        {
          id: "oreo-crepe",
          name: "Oreo Crêpe",
          description: "Crushed Oreos.",
          price: 1399,
          inStock: true,
          image: "",
        },
        {
          id: "reeses-crepe",
          name: "Reese's Crêpe",
          description: "Chocolate and peanut butter.",
          price: 1399,
          inStock: true,
          image: "",
        },
        {
          id: "biscoff-crepe",
          name: "Biscoff Crêpe",
          description:
            "Rich, sweet crêpe with Biscoff spread. Choose sushi-roll, fettuccine, or classic flat style.",
          price: 1499,
          inStock: true,
          image: "/photos/biscoff-crepe.jpg",
          featured: true,
          badge: "FAVORITE",
        },
        {
          id: "dubai-crepe",
          name: "Dubai Crêpe",
          description: "Chocolate and pistachio sauces in a marbled pattern.",
          price: 1599,
          inStock: true,
          image: "/photos/dubai-crepe.jpg",
          featured: true,
          badge: "FAVORITE",
        },
      ],
    },
    {
      name: "Waffles",
      items: [
        {
          id: "classic-waffle",
          name: "Classic Waffle",
          description: "Maple syrup and whipped cream.",
          price: 999,
          inStock: true,
          image: "",
        },
        {
          id: "golden-waffle",
          name: "The Golden Waffle",
          description: "Maple syrup and fresh berries with powdered sugar.",
          price: 1099,
          inStock: true,
          image: "",
        },
        {
          id: "biscoff-waffle",
          name: "Biscoff Waffle",
          description: "Crushed Biscoff cookies and creamy sauces.",
          price: 1199,
          inStock: true,
          image: "",
        },
        {
          id: "kinder-waffle",
          name: "Kinder Waffle",
          description: "Nutella, Kinder Bueno pieces, Kinder sticks, white chocolate.",
          price: 1199,
          inStock: true,
          image: "",
        },
        {
          id: "reeses-waffle",
          name: "Reese's Waffle",
          description: "Reese's peanut butter, chocolate chips, chocolate sauce.",
          price: 1199,
          inStock: true,
          image: "",
        },
        {
          id: "ferrero-rocher-waffle",
          name: "Ferrero Rocher Waffle",
          description: "Chocolate drizzle and Ferrero Rocher pieces.",
          price: 1199,
          inStock: true,
          image: "",
        },
        {
          id: "oreo-waffle",
          name: "Oreo Waffle",
          description: "Crushed Oreos, whipped cream, chocolate sauce.",
          price: 1199,
          inStock: true,
          image: "",
        },
        {
          id: "nutella-fruit-waffle",
          name: "Nutella & Fruit Waffle",
          description: "Waffle topped with Nutella, fresh banana slices, and strawberries.",
          price: 1199,
          inStock: true,
          image: "/photos/nutella-fruit-waffle.jpg",
        },
      ],
    },
    {
      name: "Mini Pancakes",
      items: [
        {
          id: "golden-mini-pancakes",
          name: "The Golden Mini Pancakes",
          description:
            "Golden mini pancakes, typically topped with butter and drizzled with syrup, offering a light and fluffy texture reminiscent of traditional Latin-American pancakes.",
          price: 999,
          inStock: true,
          image: "",
        },
        {
          id: "classic-mini-pancakes",
          name: "Classic Mini Pancakes",
          description: "Mini pancakes drizzled with chocolate sauce.",
          price: 1099,
          inStock: true,
          image: "/photos/classic-mini-pancakes.jpg",
        },
        {
          id: "kinder-mini-pancakes",
          name: "Kinder Mini Pancakes",
          description: "Nutella, Belgian white chocolate, and Kinder pieces.",
          price: 1199,
          inStock: true,
          image: "/photos/kinder-mini-pancakes.jpg",
        },
        {
          id: "ferrero-rocher-pancakes",
          name: "Ferrero Rocher Pancakes",
          description: "Mini pancakes drizzled with milk and white chocolate, topped with crushed Ferrero Rocher pieces.",
          price: 1199,
          inStock: true,
          image: "/photos/ferrero-rocher-pancakes.jpg",
        },
        {
          id: "reeses-mini-pancakes",
          name: "Reese's Mini Pancakes",
          description: "Reese's sauce, Reese's chocolate bars, Belgian chocolate.",
          price: 1199,
          inStock: true,
          image: "/photos/reeses-mini-pancakes.jpg",
        },
        {
          id: "oreo-mini-pancakes",
          name: "Oreo Mini Pancakes",
          description: "Crushed Oreos, Nutella, and milk Belgian chocolate.",
          price: 1199,
          inStock: true,
          image: "",
        },
        {
          id: "nutella-fruit-mini-pancakes",
          name: "Nutella & Fruit Mini Pancakes",
          description: "Strawberries, bananas, and Nutella.",
          price: 1199,
          inStock: true,
          image: "",
        },
        {
          id: "biscoff-mini-pancakes",
          name: "Biscoff Mini Pancakes",
          description: "Biscoff sauce, Biscoff crumbs, and Belgian white chocolate.",
          price: 1299,
          inStock: true,
          image: "/photos/biscoff-mini-pancakes.jpg",
        },
      ],
    },
    {
      name: "Bowls",
      items: [
        {
          id: "pizookie",
          name: "Pizookie",
          description: "Homemade chocolate chip gooey cookies with a scoop of ice cream.",
          price: 799,
          inStock: true,
          image: "/photos/pizookie.jpg",
          featured: true,
          badge: "FAVORITE",
        },
        {
          id: "classic-acai",
          name: "Classic Açaí",
          description: "Berries, strawberries, bananas, granola crumbs, peanut butter, honey.",
          price: 1099,
          inStock: true,
          image: "/photos/classic-acai.jpg",
          featured: true,
          badge: "FAVORITE",
        },
        {
          id: "peanut-butter-honey-acai",
          name: "Peanut Butter & Honey Açaí",
          description: "Açaí, banana, peanut butter, granola, honey.",
          price: 1000,
          inStock: true,
          image: "",
        },
        {
          id: "nutella-acai",
          name: "Nutella Açaí",
          description: "Açaí, Nutella, granola, blueberries, bananas, strawberries.",
          price: 1199,
          inStock: true,
          image: "/photos/nutella-acai.jpg",
        },
      ],
    },
    {
      name: "Cups",
      items: [
        {
          id: "strawberry-dubai-cup",
          name: "Strawberry Dubai Cup",
          description: "",
          price: 1200,
          inStock: true,
          image: "",
        },
        {
          id: "banana-pudding",
          name: "Banana Pudding",
          description: "",
          price: 700,
          inStock: true,
          image: "",
        },
      ],
    },
    {
      name: "Fruit Cakes",
      items: [
        {
          id: "raspberry-fruit-cake",
          name: "Raspberry Fruit Cake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/raspberry-fruit-cake.jpg",
        },
        {
          id: "apple-fruit-cake",
          name: "Apple Fruit Cake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/apple-fruit-cake.jpg",
        },
        {
          id: "coconut-fruit-cake",
          name: "Coconut Fruit Cake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/coconut-fruit-cake.jpg",
        },
        {
          id: "pumpkin-fruit-cake",
          name: "Pumpkin Fruit Cake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/pumpkin-fruit-cake.jpg",
        },
        {
          id: "mango-fruit-cake",
          name: "Mango Fruit Cake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/mango-fruit-cake.jpg",
        },
        {
          id: "strawberry-fruit-cake",
          name: "Strawberry Fruit Cake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/strawberry-fruit-cake.jpg",
        },
      ],
    },
    {
      name: "Cheesecakes",
      items: [
        {
          id: "biscoff-cheesecake",
          name: "Biscoff Cheesecake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/biscoff-cheesecake.jpg",
        },
        {
          id: "fruity-pebbles-cheesecake",
          name: "Fruity Pebbles Cheesecake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/fruity-pebbles-cheesecake.jpg",
        },
        {
          id: "cookie-monster-cheesecake",
          name: "Cookie Monster Cheesecake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/cookie-monster-cheesecake.jpg",
        },
        {
          id: "dubai-cheesecake",
          name: "Dubai Cheesecake",
          description: "",
          price: null,
          inStock: true,
          image: "/photos/dubai-cheesecake.jpg",
        },
      ],
    },
    {
      name: "Mojitos",
      description: "Non-alcoholic — lime, mint, and soda.",
      items: [
        {
          id: "strawberry-mojito",
          name: "Strawberry Mojito",
          description: "Mint, lemon, and limes with a touch of strawberries.",
          price: 799,
          inStock: true,
          image: "/photos/strawberry-mojito.jpg",
        },
        {
          id: "peachy-breeze",
          name: "Peachy Breeze",
          description: "Peach.",
          price: 699,
          inStock: true,
          image: "",
        },
        {
          id: "mango-sunset",
          name: "Mango Sunset",
          description: "Mango.",
          price: 699,
          inStock: true,
          image: "",
        },
        {
          id: "pomegranate-dusk",
          name: "Pomegranate Dusk",
          description: "Pomegranate.",
          price: 699,
          inStock: true,
          image: "/photos/pomegranate-dusk.jpg",
        },
        {
          id: "blue-horizon",
          name: "Blue Horizon",
          description: "Blue raspberry.",
          price: 699,
          inStock: true,
          image: "/photos/blue-horizon.jpg",
        },
        {
          id: "midnight-blue",
          name: "Midnight Blue",
          description: "Berry.",
          price: 699,
          inStock: true,
          image: "/photos/midnight-blue.jpg",
        },
      ],
    },
    {
      name: "Extras",
      items: [
        {
          id: "ice-cream-topping",
          name: "Ice Cream",
          description: "Top any item with ice cream.",
          price: 199,
          inStock: true,
          image: "",
        },
      ],
    },
  ] satisfies MenuCategory[],
};
