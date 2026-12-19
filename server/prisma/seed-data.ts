import { Category } from "@prisma/client";

export const editorialLooks = [
  {
    title: "Lola",
    slug: "lola-look",
    category: Category.WOMEN,
    coverImage: "/images/red_trackSuit.png",
    featured: true,
    products: [
      { productName: "Lola TrackSuit" },
      { productName: "Lola Turtle-neck" },
      { productName: "Lola Bag" },
    ],
  },
  {
    title: "Maddy",
    slug: "maddy-look",
    category: Category.WOMEN,
    coverImage: "/images/Maddy.png",
    featured: true,
    products: [
      { productName: "Maddy Top" },
      { productName: "Maddy Jeans" },
    ],
  },
  {
    title: "Stella",
    slug: "stella-look",
    category: Category.WOMEN,
    coverImage: "/images/Grey_Suit.png",
    featured: true,
      products: [
      { productName: "Stella Blazer" },
      { productName: "Stella Shirt" },
      { productName: "Stella Skirt" },
      { productName: "Stella Heels" },
    ],
  },
  {
    title: "Margie",
    slug: "margie-look",
    category: Category.WOMEN,
    coverImage: "/images/Margie.png",
    featured: true,
    products: [
      { productName: "Margie Corset" },
      { productName: "Margie Necklace" },
      { productName: "Margie Skirt" },
      { productName: "Margie Boxing Gloves" },
    ],
  },
  {
    title: "Ludvige",
    slug: "ludvige-look",
    category: Category.MEN,
    coverImage: "/images/Ludvige.png",
    featured: true,
    products: [
      { productName: "Ludvige Jacket" },
      { productName: "Ludvige Pants" },
      { productName: "Ludvige Shirt" },
      { productName: "Ludvige Suspenders" }
    ],
  },
  {
    title: "Zack",
    slug: "zack-look",
    category: Category.MEN,
    coverImage: "/images/Zack.png",
    featured: true,
    products: [{ productName: "Zack Pin striped Suit" }],
  },
  {
    title: "Mark",
    slug: "mark-look",
    category: Category.MEN,
    coverImage: "/images/Mark.png",
    featured: true,
    products: [
      { productName: "Mark Blazer" },
      { productName: "Mark Pant" },
      { productName: "Mark Shirt" },
      { productName: "Mark Tie" }
    ],
  },
  {
    title: "Ando",
    slug: "ando-look",
    category: Category.MEN,
    coverImage: "/images/Ando.png",
    featured: true,
    products: [
      { productName: "Ando Blazer" },
      { productName: "Ando Pant" },
      { productName: "Ando Necklace" },
      { productName: "Ando Glasses" }
    ],
  },
];

// EDITORIAL
export const editorialFeatures = [
  {
    title: "Women Fall 2026",
    slug: "women-fall-2026",
    description:
      "This season's looks are filled with vibrant collections of classic elevated basics, accessories, and timeless outerwear.",
    season: "Fall 2026",
    category: Category.WOMEN,
    coverImage: "/images/editorial-w1.png",
    featured: true,

    images: [
      "/images/editorial-w1.png",
      "/images/editorial-w2.png",
      "/images/editorial-w3.png",
      "/images/editorial-w4.png",
    ],
  },

  {
    title: "Men Fall 2026",
    slug: "men-fall-2026",
    description:
      "Tailored silhouettes, textured fabrics, and modern essentials define this season's menswear edit.",
    season: "Fall 2026",
    category: Category.MEN,
    coverImage: "/images/editorial-m1.png",
    featured: true,

    images: [
      "/images/editorial-m1.png",
      "/images/editorial-m2.png",
      "/images/editorial-m3.png",
      "/images/editorial-m4.png",
    ],
  },
];

// PRODUCTS
export const products = [
  {
    name: "Cassie Cashmere Sweater",
    price: 150,
    category: "women",
    group: "Tops",
    collection: "butter_yellow",
    description: "100% cashmere sweater",
    images: ["/images/Cassie_Sweater.png"],
    variants: [
      { size: "s", color: "yellow", stock: 5 },
      { size: "m", color: "yellow", stock: 3 },
      { size: "l", color: "yellow", stock: 0 },
    ],
  },
  {
    name: "Cassie Kitten Heels",
    price: 150,
    category: "women",
    group: "Shoes",
    collection: "butter-yellow",
    description: "Kitten Heels",
    images: ["/images/Cassie_Kitten_Heel.png"],
    variants: [
      { size: "s", color: "yellow", stock: 5 },
      { size: "m", color: "yellow", stock: 3 },
      { size: "l", color: "yellow", stock: 0 },
    ],
  },
  {
    name: "Cassie Cotton Wrap Top",
    price: 150,
    category: "women",
    group: "Tops",
    collection: "butter-yellow",
    description: "Cotton Wrap Top",
    images: ["/images/Cassie_Wrap_Top.png"],
    variants: [
      { size: "s", color: "yellow", stock: 5 },
      { size: "m", color: "yellow", stock: 3 },
      { size: "l", color: "yellow", stock: 0 },
    ],
  },
  {
    name: "Cassie Daisy Socks",
    price: 15,
    category: "women",
    group: "Accessories",
    collection: "butter-yellow",
    description: "100% cotton socks",
    images: ["/images/Cassie_Socks.png"],
    variants: [
      { size: "s", color: "yellow", stock: 5 },
      { size: "m", color: "yellow", stock: 3 },
      { size: "l", color: "yellow", stock: 0 },
    ],
  },
  {
    name: "Lola TrackSuit",
    price: 120,
    category: "women",
    group: "Top Bottoms",
    collection: "tomato-red",
    description: "Lola Track Suit",
    images: [
      "/images/lola-tracksuit.png",
    ],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Lola Turtle-neck",
    price: 60,
    category: "women",
    group: "Tops",
    collection: "tomato-red",
    description: "Turtleneck worn in the Lola editorial",
    images: [
      "/images/lola-turtleneck.png",
      "/images/lola-turtleneck-45.png",
      "/images/lola-turtleneck-90.png",
      "/images/lola-turtleneck-180.png",
    ],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Daisy Sweater",
    price: 60,
    category: "women",
    group: "Tops",
    collection: "powder-pink",
    description: "Turtleneck worn in the Lola editorial",
    images: [
      "/images/daisy-top.png",
    ],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Daisy Bloomer",
    price: 60,
    category: "women",
    group: "Bottoms",
    collection: "powder-pink",
    description: "Turtleneck worn in the Lola editorial",
    images: [
      "/images/daisy-bloomer.png",
    ],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Daisy Flat",
    price: 60,
    category: "women",
    group: "Shoes",
    collection: "powder-pink",
    description: "Turtleneck worn in the Lola editorial",
    images: [
      "/images/daisy-flat.avif",
    ],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Wimsy Dress",
    price: 60,
    category: "women",
    group: "Top",
    collection: "lime-green",
    description: "Silk dress",
    images: [
      "/images/wimsy-dress.avif",
    ],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Wimsy Top",
    price: 60,
    category: "women",
    group: "Top",
    collection: "lime-green",
    description: "crotchet long sleeve",
    images: [
      "/images/wimsy-top.png",
    ],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Wimsy Flat",
    price: 60,
    category: "women",
    group: "Shoes",
    collection: "lime-green",
    description: "greeny stiletto flat",
    images: [
      "/images/wimsy-heel.avif",
    ],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Lola Bag",
    price: 90,
    category: "women",
    collection: "",
    group: "Accessories",
    description: "Bag worn in the Lola editorial",
    images: [
      "/images/lola-bag.png",
    ],
    variants: [
      { size: "s", color: "black", stock: 5 },
      { size: "m", color: "black", stock: 3 },
      { size: "l", color: "black", stock: 0 },
    ],
  },
  {
    name: "Maddy Top",
    price: 80,
    category: "women",
    collection: "",
    group: "Bottoms",
    description: "100% cotton",
    images: ["/images/maddy-top.png"],
    variants: [
      { size: "s", color: "black", stock: 5 },
      { size: "m", color: "black", stock: 3 },
      { size: "l", color: "black", stock: 0 },
    ],
  },
  {
    name: "Maddy Jeans",
    price: 45,
    category: "women",
    collection: "",
    group: "Bottoms",
    description: "black denim 100% cotton",
    images: ["/images/Maddy-Jeans.png"],
    variants: [
      { size: "s", color: "grey", stock: 5 },
      { size: "m", color: "grey", stock: 3 },
      { size: "l", color: "grey", stock: 0 },
    ],
  },
  {
    name: "Stella Blazer",
    price: 120,
    category: "women",
    collection: "",
    group: "Tops",
    description: "Plat Blazer",
    images: ["/images/Stella-Blazer.png"],
    variants: [
      { size: "s", color: "grey", stock: 5 },
      { size: "m", color: "grey", stock: 3 },
      { size: "l", color: "grey", stock: 0 },
    ],
  },
  {
    name: "Stella Shirt",
    price: 120,
    category: "women",
    collection: "",
    group: "Tops",
    description: "Shirt",
    images: ["/images/Stella-Shirt.png"],
    variants: [
      { size: "s", color: "blue", stock: 5 },
      { size: "m", color: "blue", stock: 3 },
      { size: "l", color: "blue", stock: 0 },
    ],
  },
  {
    name: "Stella Skirt",
    price: 120,
    category: "women",
    collection: "",
    group: "Tops",
    description: "Plat Suit",
    images: ["/images/Stella-Skirt.png"],
    variants: [
      { size: "s", color: "grey", stock: 5 },
      { size: "m", color: "grey", stock: 3 },
      { size: "l", color: "grey", stock: 0 },
    ],
  },
  {
    name: "Stella Socks",
    price: 120,
    category: "women",
    collection: "",
    group: "Accessories",
    description: "Plat Suit",
    images: ["/images/Stella-Socks.png"],
    variants: [
      { size: "s", color: "black", stock: 5 },
      { size: "m", color: "black", stock: 3 },
      { size: "l", color: "black", stock: 0 },
    ],
  },
  {
    name: "Stella Heels",
    price: 120,
    category: "women",
    group: "Shoes",
    collection: "women-editorial",
    description: "Plat Suit",
    images: ["/images/Stella-Heels.png"],
    variants: [
      { size: "s", color: "black", stock: 5 },
      { size: "m", color: "black", stock: 3 },
      { size: "l", color: "black", stock: 0 },
    ],
  },
  {
    name: "Margie Corset",
    price: 120,
    category: "women",
    collection: "women-editorial",
    group: "Tops",
    description: "Gold encrusted corset top",
    images: ["/images/Margie_corset.png"],
    variants: [
      { size: "s", color: "gold", stock: 5 },
      { size: "m", color: "gold", stock: 3 },
      { size: "l", color: "gold", stock: 0 },
    ],
  },
  {
    name: "Margie Necklace",
    price: 60,
    category: "women",
    collection: "women-editorial",
    group: "Accessories",
    description: "Plat Suit",
    images: ["/images/marg-necklace.png"],
    variants: [
      { size: "s", color: "gold", stock: 5 },
      { size: "m", color: "gold", stock: 3 },
      { size: "l", color: "gold", stock: 0 },
    ],
  },
  {
    name: "Margie Skirt",
    price: 120,
    category: "women",
    collection: "women-editorial",
    group: "Tops",
    description: "Gold encrusted corset top",
    images: ["/images/Margie-Skirt.png"],
    variants: [
      { size: "s", color: "blue", stock: 5 },
      { size: "m", color: "blue", stock: 3 },
      { size: "l", color: "blue", stock: 0 },
    ],
  },
  {
    name: "Margie Boxing Gloves",
    price: 120,
    category: "women",
    collection: "women-editorial",
    group: "Accessories",
    description: "Gold encrusted corset top",
    images: ["/images/Margie-Boxing-Gloves.png"],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Ludvige Jacket",
    price: 500,
    category: "men",
    group: "Tops",
    collection: "women-editorial",
    description: "Fur lines Jacket",
    images: ["/images/Ludvige-Pancho.png"],
    variants: [
      { size: "s", color: "beige", stock: 5 },
      { size: "m", color: "beige", stock: 3 },
      { size: "l", color: "beige", stock: 0 },
    ],
  },
  {
    name: "Ludvige Pants",
    price: 500,
    category: "men",
    group: "Bottoms",
    collection: "women-editorial",
    description: "Fur lines Jacket",
    images: ["/images/Ludvige-Pants.png"],
    variants: [
      { size: "s", color: "black", stock: 5 },
      { size: "m", color: "black", stock: 3 },
      { size: "l", color: "black", stock: 0 },
    ],
  },
  {
    name: "Ludvige Shirt",
    price: 500,
    category: "men",
    group: "Tops",
    collection: "women-editorial",
    description: "Fur lines Jacket",
    images: ["/images/Ludvige-Shirt.png"],
    variants: [
      { size: "s", color: "white", stock: 5 },
      { size: "m", color: "white", stock: 3 },
      { size: "l", color: "white", stock: 0 },
    ],
  },
  {
    name: "Ludvige Suspenders",
    price: 500,
    category: "men",
    group: "Accessories",
    collection: "women-editorial",
    description: "Fur lines Jacket",
    images: ["/images/Ludvige-Suspenders.png"],
    variants: [
      { size: "s", color: "black", stock: 5 },
      { size: "m", color: "black", stock: 3 },
      { size: "l", color: "black", stock: 0 },
    ],
  },
  {
    name: "Zack Pin striped Suit",
    price: 250,
    category: "men",
    group: "Tops",
    collection: "women-editorial",
    description: "Brown white striped and lined Jacket",
    images: ["/images/Zack.png"],
    variants: [
      { size: "s", color: "brown", stock: 5 },
      { size: "m", color: "brown", stock: 3 },
      { size: "l", color: "brown", stock: 0 },
    ],
  },

  {
    name: "Mark Blazer",
    price: 250,
    category: "men",
    group: "Jacket",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/Mark-Blazer.png"],
    variants: [
      { size: "s", color: "pink", stock: 5 },
      { size: "m", color: "pink", stock: 3 },
      { size: "l", color: "pink", stock: 0 },
    ],
  },
  {
    name: "Mark Pant",
    price: 250,
    category: "men",
    group: "Bottoms",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/Mark-Pant.png"],
    variants: [
      { size: "s", color: "pink", stock: 5 },
      { size: "m", color: "pink", stock: 3 },
      { size: "l", color: "pink", stock: 0 },
    ],
  },
  {
    name: "Mark Shirt",
    price: 250,
    category: "men",
    group: "Tops",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/Mark-Shirt.png"],
    variants: [
      { size: "s", color: "white", stock: 5 },
      { size: "m", color: "white", stock: 3 },
      { size: "l", color: "white", stock: 0 },
    ],
  },
  {
    name: "Mark Tie",
    price: 250,
    category: "men",
    group: "Accessories",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/Mark-Tie.png"],
    variants: [
      { size: "s", color: "red", stock: 5 },
      { size: "m", color: "red", stock: 3 },
      { size: "l", color: "red", stock: 0 },
    ],
  },
  {
    name: "Ando Green Suit",
    price: 250,
    category: "men",
    group: "Jackets",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/Ando_jacket.png"],
    variants: [
      { size: "s", color: "green", stock: 5 },
      { size: "m", color: "green", stock: 3 },
      { size: "l", color: "green", stock: 0 },
    ],
  },
  {
    name: "Ando Blazer",
    price: 250,
    category: "men",
    group: "Jackets",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/ando-blazer.png"],
    variants: [
      { size: "s", color: "green", stock: 5 },
      { size: "m", color: "green", stock: 3 },
      { size: "l", color: "green", stock: 0 },
    ],
  },
  {
    name: "Ando Pant",
    price: 250,
    category: "men",
    group: "Bottoms",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/Ando-pants.png"],
    variants: [
      { size: "s", color: "green", stock: 5 },
      { size: "m", color: "green", stock: 3 },
      { size: "l", color: "green", stock: 0 },
    ],
  },
  {
    name: "Ando Necklace",
    price: 250,
    category: "men",
    group: "Accessories",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/Ando-pants.png"],
    variants: [
      { size: "s", color: "silver", stock: 5 },
      { size: "m", color: "silver", stock: 3 },
      { size: "l", color: "silver", stock: 0 },
    ],
  },
  {
    name: "Ando Glasses",
    price: 250,
    category: "men",
    group: "Accessories",
    collection: "women-editorial",
    description: "lined Jacket",
    images: ["/images/Ando-pants.png"],
    variants: [
      { size: "s", color: "gold", stock: 5 },
      { size: "m", color: "gold", stock: 3 },
      { size: "l", color: "gold", stock: 0 },
    ],
  },

];
// TREND COLORS
export const colorTrends = [
  {
    title: "Tomato Red",
    season: "Fall 2026",
    slug: "tomato-red",
    description: "Confident, a little theatrical. Tomato red is the coat you spot from across the street, and it's best worn without apology. Pair it with mocha, cream and washed denim, keep everything else quiet, and let one piece carry the red. It gets real depth in knit, leather and satin.",
    colorHex: "#d00c23",
    featured: true,

    slides: [
      {
        imageUrl: "/images/Fall_Runway/TR-chanel-fall-2026-ready-to-wear.webp",
        vidUrl: "/images/Fall_Runway/TR-Chanel-fall26-readytowear.webm",
        
        designer: "Chanel",
        director: "Matthieu Blazy",
        season: "PARIS 2026: Ready to Wear",
        model: "Vika Evseeva - Look ?"
      },
      {
        imageUrl: "/images/Fall_Runway/TR-louis-vuitton-fall-2026.webp",
        vidUrl: "/images/Fall_Runway/louis-vuitton-fall-2026.mp4",

        designer: "Louis Vuitton",
        director: "Pharrell Williams",
        stylist: "Matthew Henson",
        season: "PARIS 2026: Men's Ready to Wear",
        model: "Timilehin Owolabi - Look 1"
      },
      {
        imageUrl: "/images/Fall_Runway/TR_willy-chavarria-fall-2025.webp",
        vidUrl: "/images/Fall_Runway/TR_willy-chavarria-fall-2025.mp4",

        designer: "Willy Chavarria",
        director: "Willy Chavarria",
        stylist: "Carlos Nazario",
        season: "PARIS 2025: Men's Ready to Wear",
        model: "? - Look 46"
      },
      {
        imageUrl: "/images/Fall_Runway/TR_Chanel Fall 2025.png",
        vidUrl: "/images/Fall_Runway/TR_Chanel Fall 2025.mp4",

        designer: "Chanel",
        director: "Matthieu Blazy",
        season: "PARIS 2025: Women's Ready to Wear",
        model: "Sofia Steinberg - Look 25"
      },
      {
        imageUrl: "/images/Fall_Runway/TR_Lacoste Fall 2026.png",
        vidUrl: "/images/Fall_Runway/TR_Lacoste Fall 2026.mp4",

        designer: "Lacoste",
        stylist: "Jacob K",
        director: "Pelagia Kolotouros",
        season: "PARIS 2026: Ready to Wear",
        model: "? - Look 29"
      },
    ],
  },
  {
    title: "Powder Pink",
    season: "Fall 2026",
    slug: "powder-pink",
    description: "Soft, warm and a little nostalgic, powder pink feels like a quiet morning, delicate without being sweet. Layer it with butter yellow or cream for a tonal look, or ground it with mocha. It looks best in fluid fabrics like silk, fine knit and cotton poplin.",
    colorHex: "#f0cec0",
    featured: true,

    slides: [
      {
        imageUrl: "/images/Fall_Runway/PP-chanel-fall-2026-couture-credit-gorunway.webp",
        vidUrl: "/images/Fall_Runway/FSH-1783529851382-044v01a.webm",

        designer: "Chanel",
        director: "Matthieu Blazy",
        season: "PARIS 2026: Haute Couture",
        model: "Pang Yi - Look 35"
      },
      {
        imageUrl: "/images/Fall_Runway/PP-shushu-tong-fall-2026-ready-to-wear-shanghai-credit-brand.webp",
        vidUrl: "",

        designer: "Shushu Tong",
        director: "Liushu Lei and Yutong Jiang",
        stylist: "Liu Xiao",
        season: "SHANGHAI 2026: Ready to Wear",
        model: "?"
      },
      {
        imageUrl: "/images/Fall_Runway/PP-carven-fall25.webp",
        vidUrl: "",

        designer: "Carven",
        director: "Mark Howard Thomas",
        season: "PARIS 2025: Ready to Wear",
        model: "Wang Fei - Look 20"
      },
      {
        imageUrl: "/images/Fall_Runway/PP-amiri-fall-2026.webp",
        vidUrl: "/images/Fall_Runway/PP-amiri-fall-2026.mp4",

        designer: "Amiri",
        director: "Mike Amiri",
        stylist: "Ellie Grace Cumming",
        season: "PARIS 2026: Men's Ready to Wear",
        model: "Lebo Malope - Look 6"
      },
      {
        imageUrl: "/images/Fall_Runway/PP-chanel-fall-2026-ready-to-wear.webp",
        vidUrl: "/images/Fall_Runway/PP-chanel-f26-readytowear.webm",

        designer: "Chanel",
        director: "Matthieu Blazy",
        season: "PARIS 2026: Women's Ready to Wear",
        model: "Renée - Look 13"
      },
    ],
  },
  {
    title: "Butter Yellow",
    season: "Fall 2026",
    slug: "butter-yellow",
    description: "Creamy, bright and easy, butter yellow brings light into a wardrobe without shouting about it. Wear it against denim, white or powder pink, or with mocha for contrast. Cashmere and soft cotton make the color look even richer.",
    colorHex: "#faf7d9",
    featured: true,

    slides: [
      {
        imageUrl: "/images/Fall_Runway/BY-schiaparelli-fall-2026-ready-to-wear.webp",
        vidUrl: "",

        designer: "Schiaparelli",
        director: "Daniel Roseberry",
        stylist: "Marie Chaix ",
        season: "PARIS 2026: ",
        model: "? - Look 3"
      },
      {
        imageUrl: "/images/Fall_Runway/BY-sacai-fall-2026.webp",
        vidUrl: "",

        designer: "Sacai",
        director: "Chitose Abe",
        stylist: "Karl Templer",
        season: "PARIS 2026: Ready to Wear",
        model: "Frauke Nijs - Look 51"
      },
      {
        imageUrl: "/images/Fall_Runway/BY_Chanel Fall 2026.png",
        vidUrl: "/images/Fall_Runway/FSH-1788427152715-002v01.webm",

        designer: "Chanel",
        director: "Matthieu Blazy",
        stylist: "",
        season: "PARIS 2026: Women's Ready to Wear",
        model: "Bhavitha Mandava - Look 2"
      },
      {
        imageUrl: "/images/Fall_Runway/BY_gucci_f25.png",
        vidUrl: "/images/Fall_Runway/BY-gucci-fall25-look10m.mp4",

        designer: "Gucci",
        director: "Gucci design studio",
        stylist: "Suzanne Koller",
        season: "MILAN 2025: Ready to Wear",
        model: "Abdulsalam Adeigbe - Look 10"
      },
      {
        imageUrl: "/images/Fall_Runway/BY_W_gucci_f25.png",
        vidUrl: "/images/Fall_Runway/BY-gucci-fall25-look10.mp4",

        designer: "Gucci",
        director: "Gucci design studio",
        stylist: "Suzanne Koller",
        season: "MILAN 2025: Ready to Wear",
        model: "Vanessa Warg - Look 10"
      },
    ],
  },
  {
    title: "Mocha Mousse",
    season: "Fall 2026",
    slug: "mocha-mousse",
    description: "Deep, warm and expensive-looking, mocha is the color of an understated wardrobe that never has to try. It works as the base for everything else in the palette, especially tomato red and butter yellow. Suede, wool and leather give it the most richness.",
    colorHex: "#56433a",
    featured: true,

    slides: [
      {
        imageUrl: "/images/Fall_Runway/MM_gucci_f25.png",
        vidUrl: "/images/Fall_Runway/mm-gucci-fall25-look23.mp4",

        designer: "Gucci",
        director: "Gucci design studio",
        stylist: "Suzanne Koller",
        season: "MILAN 2025: Ready to Wear",
        model: "Ella Dalton - Look 23"
      },
      {
        imageUrl: "/images/Fall_Runway/MM-giorgio-armani-fall-2026.webp",
        vidUrl: "/images/Fall_Runway/MM-giorgio-armani-fall-2026.mp4",

        designer: "Giorgio Armani",
        director: "Leo Dell'Orco",
        stylist: "",
        season: "MILAN 2026: Men's Ready to Wear",
        model: "? - Look 59"
      },
      {
        imageUrl: "/images/Fall_Runway/MM-amiri-fall-2026-menswear-credit-gorunway.webp",
        vidUrl: "/images/Fall_Runway/MM-amiri-fall-2026-menswear-credit-gorunway.mp4",

        designer: "Amiri",
        director: "Mike Amiri",
        stylist: "Ellie Grace Cumming",
        season: "PARIS 2026: Men's Ready to Wear",
        model: "Nana Yaw Akuamoah - Look 19"
      },
      {
        imageUrl: "/images/Fall_Runway/MM-dolce-and-gabbana-fall-2025.webp",
        vidUrl: "/images/Fall_Runway/MM-dolce-and-gabbana-fall-2025.mp4",

        designer: "Dolce and Gabbana",
        director: "Domenico Dolce and Stefano Gabbana ",
        stylist: "Karl Templer",
        season: "MILAN 2026: Men's Redy to Wear",
        model: "Matthew Seymour - Look 11"
      },
    ],
  },
  {
    title: "Lime Green",
    season: "Fall 2026",
    slug: "lime-green",
    description: "Sharp, playful and unexpected, lime green is the one with an edge, the shade you wear when you want to be remembered. Use it as an accent against mocha or deep neutrals, such as a bag, a scarf or one piece in a sea of dark tones. A little goes a long way.",
    colorHex: "#aaad2b",
    featured: true,

    slides: [
      {
        imageUrl: "/images/Fall_Runway/LG-christian-dior-fall-2026-couture-credit-gorunway.webp",
        vidUrl: "/images/Fall_Runway/LG-christian-dior-fall-2026-couture-credit-gorunway.mp4",

        designer: "Christian Dior",
        director: "Jonathan Anderson",
        stylist: "Benjamin Bruno",
        season: "PARIS 2026: Haute Couture",
        model: "? - Look 5"
      },
      {
        imageUrl: "/images/Fall_Runway/LG-shushu-tong-fall-2026-ready-to-wear-shanghai-credit-brand.webp",
        vidUrl: "/images/Fall_Runway/LG-shushu-tong-fall-2026-ready-to-wear-shanghai-credit-brand.mp4",

        designer: "shushu tong",
        director: "Liushu Lei and Yutong Jiang",
        stylist: "Liu Xiao",
        season: "SHANGHAI 2026: Ready to Wear",
        model: "? - Look 15"
      },
      {
        imageUrl: "/images/Fall_Runway/LG-comme-des-garcons-homme-plus-fall-2025.webp",
        vidUrl: "/images/Fall_Runway/LG-comme-des-garcons-homme-plus-fall-2025.mp4",

        designer: "Comme des Garçons Homme Plus",
        director: "Rei Kawakubo",
        stylist: "Rei Kawakubo",
        season: "PARIS 2025: Men's Ready to Wear",
        model: "Jibriil Ollow - Look 1"
      },
      {
        imageUrl: "/images/Fall_Runway/LG_gucci_f25_2.png",
        vidUrl: "/images/Fall_Runway/gucci-fall26-look13.mp4",

        designer: "Gucci",
        director: "Gucci design studio",
        stylist: "Suzanne Koller",
        season: "MILAN 2025: Ready to Wear",
        model: "? - Look 13"
      },
      {
        imageUrl: "/images/Fall_Runway/LG_Chanel Fall 2025.png",
        vidUrl: "/images/Fall_Runway/LG_Chanel Fall 2025.mp4",

        designer: "Chanel design studio",
        director: "Louise Trotter",
        stylist: "",
        season: "PARIS 2025: Women's Ready to Wear",
        model: "Claire Marie Biegalski - Look 26"
      },
    ],
  },
];