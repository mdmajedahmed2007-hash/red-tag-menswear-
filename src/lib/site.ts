export const site = {
  name: "RED TAG Menswear",
  short: "REDTAG",
  tagline: "Trusted Export Collection in Sylhet",
  slogan: "Quality you can feel. Confidence you can wear.",
  address: "145, Dishari, Hawapara, East Zindabazar, Sylhet 3100",
  hours: "10:00 AM – 10:00 PM",
  hoursNote: "Open every day except Friday",
  phoneDisplay: "+880 1636-016070",
  phoneHref: "tel:+8801636016070",
  whatsapp: "https://wa.me/8801636016070",
  email: "redtagsylhet@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61592559354533",
  messenger: "https://m.me/61592559354533",
  instagram: "https://www.instagram.com/redtag.menswear",
  tiktok: "https://www.tiktok.com/@red.tag.menswear",
  demoDelivery: 80,
};

export type Category = "sweaters" | "puffer-jackets" | "custom-jerseys";
export interface Product {
  slug: string; name: string; category: Category; price: number; compareAt?: number;
  img: string; colour: string; colourHex: string; badge?: string; blurb: string;
  details: string[]; custom?: boolean; small?: boolean;
}
export const categories: { slug: Category; name: string; line: string; img: string }[] = [
  { slug: "sweaters", name: "Sweaters & Knits", line: "Knitted polos, half-zips and cable knits for Sylhet winter evenings.", img: "/images/sweater-cream-cable.webp" },
  { slug: "puffer-jackets", name: "Puffer Jackets", line: "Hooded, high-GSM winter puffers. Fixed price, no bargaining games.", img: "/images/puffer-black.webp" },
  { slug: "custom-jerseys", name: "Custom Jersey Sets", line: "Your name. Your number. Your team. Football & cricket sets made to represent you.", img: "/images/jersey-maroon.webp" },
];
const knit = ["Export-collection knit", "Fixed price in store", "Sizes M / L / XL / XXL (demo)"];
const puffer = ["Hooded winter puffer", "High-GSM padding feel", "Sizes M / L / XL / XXL (demo)"];
const jersey = ["Jersey + shorts set", "Custom name & number print", "Individual & team orders", "Sizes M / L / XL / XXL (demo)"];
export const products: Product[] = [
  { slug:"teal-knitted-polo-sweater", name:"Teal Knitted Polo Sweater", category:"sweaters", price:1050, compareAt:1350, img:"/images/sweater-teal-polo.webp", colour:"Teal", colourHex:"#2e5f63", badge:"New knit", blurb:"A ribbed knitted polo with script chest detail — smart enough for dinner, warm enough for the ride home.", details:knit, small:true },
  { slug:"olive-half-zip-sweater", name:"Olive Half-Zip Sweater", category:"sweaters", price:950, img:"/images/sweater-olive-halfzip.webp", colour:"Olive", colourHex:"#4c5a2e", blurb:"Ribbed half-zip in deep olive. Zip it up against the cold, open it when the adda heats up.", details:knit, small:true },
  { slug:"cream-cable-knit-sweater", name:"Cream Cable-Knit Sweater", category:"sweaters", price:1150, compareAt:1450, img:"/images/sweater-cream-cable.webp", colour:"Cream", colourHex:"#ece2cc", badge:"Best seller", blurb:"Chunky cable texture in soft cream — the one that goes with every trouser you own.", details:knit, small:true },
  { slug:"black-bold-letter-knit", name:"Black Bold-Letter Knit", category:"sweaters", price:850, img:"/images/sweater-black-letter.webp", colour:"Black / White", colourHex:"#17171a", blurb:"Oversized letter graphics on a black knit. Street energy, export finish.", details:knit, small:true },
  { slug:"charcoal-hooded-puffer", name:"Charcoal Hooded Puffer Jacket", category:"puffer-jackets", price:2450, compareAt:2950, img:"/images/puffer-charcoal.webp", colour:"Charcoal", colourHex:"#34363b", badge:"Premium", blurb:"Matte charcoal hooded puffer with a red chest stripe and deep zip pockets. Built for real cold.", details:puffer },
  { slug:"cream-three-stripe-puffer", name:"Cream Three-Stripe Puffer Jacket", category:"puffer-jackets", price:2150, img:"/images/puffer-cream.webp", colour:"Cream", colourHex:"#e8dfd0", blurb:"Cream hooded puffer with triple-stripe sleeves — clean, bright, unmistakably winter.", details:puffer },
  { slug:"black-hooded-puffer", name:"Black Hooded Puffer Jacket", category:"puffer-jackets", price:1850, compareAt:2250, img:"/images/puffer-black.webp", colour:"Black", colourHex:"#101012", badge:"Best seller", blurb:"The everyday black puffer: hooded, quilted, goes over everything from panjabi to jersey.", details:puffer },
  { slug:"maroon-custom-jersey-set", name:"Maroon Custom Jersey Set", category:"custom-jerseys", price:750, img:"/images/jersey-maroon.webp", colour:"Maroon", colourHex:"#6d1220", badge:"Team favourite", blurb:"Maroon match set with wave-pattern sleeves. Add your name and number — make it yours.", details:jersey, custom:true },
  { slug:"green-custom-jersey-set", name:"Green Custom Jersey Set", category:"custom-jerseys", price:750, img:"/images/jersey-green.webp", colour:"Green", colourHex:"#0d3b2e", blurb:"Deep green geometric set with gold trim. Designed for you, made to represent you.", details:jersey, custom:true },
  { slug:"cream-navy-custom-jersey-set", name:"Cream & Navy Custom Jersey Set", category:"custom-jerseys", price:700, img:"/images/jersey-cream-navy.webp", colour:"Cream / Navy", colourHex:"#22304f", blurb:"Retro cream body, navy sleeves, paint-splash sides. A classic that photographs well.", details:jersey, custom:true },
  { slug:"navy-custom-jersey-set", name:"Navy Custom Jersey Set", category:"custom-jerseys", price:850, compareAt:1050, img:"/images/jersey-navy.webp", colour:"Navy", colourHex:"#1d3a6e", badge:"New design", blurb:"Navy set with red-white side stripes and textured body. Not just a jersey — it's your identity.", details:jersey, custom:true },
  { slug:"teal-white-custom-jersey-set", name:"Teal & White Custom Jersey Set", category:"custom-jerseys", price:650, img:"/images/jersey-teal.webp", colour:"Teal / White", colourHex:"#159a8c", blurb:"Fresh teal-and-white brushstroke set. Light, loud, ready for match day.", details:jersey, custom:true },
];
export const bySlug = (s: string) => products.find(p => p.slug === s);
export const taka = (n: number) => "৳" + n.toLocaleString("en-IN");
