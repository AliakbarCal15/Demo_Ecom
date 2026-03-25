import ashwagandhaImg from "@/assets/product-ashwagandha.jpg";
import amlaImg from "@/assets/product-amla.jpg";
import triphalaImg from "@/assets/product-triphala.jpg";
import kadhaImg from "@/assets/product-kadha.jpg";
import shilajitImg from "@/assets/product-shilajit.jpg";
import honeyImg from "@/assets/product-honey.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  benefits: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Ashwagandha Powder",
    price: 349,
    image: ashwagandhaImg,
    benefits: "Reduces stress, boosts energy & improves focus naturally.",
    category: "Powder",
  },
  {
    id: 2,
    name: "Amla Juice",
    price: 249,
    image: amlaImg,
    benefits: "Rich in Vitamin C, strengthens immunity & promotes glowing skin.",
    category: "Juice",
  },
  {
    id: 3,
    name: "Triphala Churna",
    price: 199,
    image: triphalaImg,
    benefits: "Aids digestion, detoxifies the body & supports gut health.",
    category: "Churna",
  },
  {
    id: 4,
    name: "Pure Shilajit Resin",
    price: 599,
    image: shilajitImg,
    benefits: "Boosts stamina, enhances energy & supports vitality naturally.",
    category: "Resin",
  },
  {
    id: 5,
    name: "Organic Honey",
    price: 449,
    image: honeyImg,
    benefits: "Pure, unprocessed honey — natural sweetener with healing properties.",
    category: "Honey",
  },
];
