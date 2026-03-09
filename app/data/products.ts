export type Product = {
  name: string;
  detail: string;
  price: string;
  image: string;
  category: "Günlük" | "Premium" | "Seremoni";
  featured?: boolean;
};

export const products: Product[] = [
  {
    name: "Ivory Pearl",
    detail: "İnci detaylı saten fiyonk toka",
    price: "299 TL",
    image: "/products/ivory-pearl.svg",
    category: "Seremoni",
    featured: true,
  },
  {
    name: "Tarcin Bloom",
    detail: "Keten dokulu çiçek formlu toka",
    price: "259 TL",
    image: "/products/tarcin-bloom.svg",
    category: "Günlük",
    featured: true,
  },
  {
    name: "Midnight Velvet",
    detail: "Kadife kaplı minimal tokalar",
    price: "279 TL",
    image: "/products/midnight-velvet.svg",
    category: "Premium",
    featured: true,
  },
  {
    name: "Rose Dust",
    detail: "Pastel tonlu ikili toka seti",
    price: "329 TL",
    image: "/products/rose-dust.svg",
    category: "Seremoni",
  },
  {
    name: "Luna Clip",
    detail: "Günlük kullanım için oval toka",
    price: "219 TL",
    image: "/products/luna-clip.svg",
    category: "Günlük",
  },
  {
    name: "Amber Knot",
    detail: "Düğüm formlu premium seri",
    price: "349 TL",
    image: "/products/amber-knot.svg",
    category: "Premium",
  },
];
