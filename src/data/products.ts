import { v4 as uuidv4 } from "uuid";

import BleuAvif from "/BLEU.avif";
import BleuWebp from "/BLEU.webp";
import DolceAvif from "/Dolce&Gabbana.avif";
import DolceWebp from "/Dolce&Gabbana.webp";
import FotoAvif from "/Foto Producto con IA.avif";
import FotoWebp from "/Foto Producto con IA.webp";
import KilianAvif from "/kilian.avif";
import KilianWebp from "/kilian.webp";
import SpiceAvif from "/Spicebomb Extreme Viktor&Rolf.avif";
import SpiceWebp from "/Spicebomb Extreme Viktor&Rolf.webp";
import TeaAvif from "/tea.avif";
import TeaWebp from "/tea.webp";
import TomAvif from "/Tom Ford Oud Wood.avif";
import TomWebp from "/Tom Ford Oud Wood.webp";
import VersaceAvif from "/VERSACE.avif";
import VersaceWebp from "/VERSACE.webp";

export interface Product {
  productId: string;
  imageAvif: string;
  imageWebp: string;
  productName: string;
  description: string;
  price: string;
}

export const products: Product[] = [
  { productId: uuidv4(), imageAvif: DolceAvif, imageWebp: DolceWebp, productName: "Dolce", description: "Feel The Nature.", price: "$30.00" },
  { productId: uuidv4(), imageAvif: BleuAvif, imageWebp: BleuWebp, productName: "Bleu", description: "Be The Ice.", price: "$35.00" },
  { productId: uuidv4(), imageAvif: FotoAvif, imageWebp: FotoWebp, productName: "Foto", description: "Be The Fire.", price: "$35.00" },
  { productId: uuidv4(), imageAvif: KilianAvif, imageWebp: KilianWebp, productName: "Kilian", description: "No Fear.", price: "$25.00" },
  { productId: uuidv4(), imageAvif: SpiceAvif, imageWebp: SpiceWebp, productName: "Spice", description: "In Action.", price: "$25.00" },
  { productId: uuidv4(), imageAvif: TeaAvif, imageWebp: TeaWebp, productName: "Tea", description: "Smells As It Tastes.", price: "$40.00" },
  { productId: uuidv4(), imageAvif: TomAvif, imageWebp: TomWebp, productName: "Tom", description: "No Escape.", price: "$35.00" },
  { productId: uuidv4(), imageAvif: VersaceAvif, imageWebp: VersaceWebp, productName: "Versace", description: "This Is Sparta.", price: "$40.00" },
];