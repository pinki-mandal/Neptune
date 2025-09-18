import { v4 as uuid } from "uuid";

/**
 * Category Database can be added here.
 * You can add category of your wish with different attributes
 * */

export const categories = [
  {
    _id: uuid(),
    category: "Apple",
    description:
      "literature in the form of prose, especially novels, that describes imaginary events and people",
    image: "https://m.media-amazon.com/images/I/71xb2xkN5qL._AC_UY327_FMwebp_QL65_.jpg"
    
  },
  {
    _id: uuid(),
    category: "Samsung",
    description:
      "Non-fiction is writing that gives information or describes real events, rather than telling a story.",
    image: "https://m.media-amazon.com/images/I/81T3olLXpUL._AC_UY327_FMwebp_QL65_.jpg"
    
  },
  {
    _id: uuid(),
    category: "Motorola",
    description:
      "Meant to cause discomfort and fear for both the character and readers, horror writers often make use of supernatural and paranormal elements in morbid stories that are sometimes a little too realistic.",
    image: "https://m.media-amazon.com/images/I/61xBynqDfVL._AC_UY327_FMwebp_QL65_.jpg"
  },
  {
  _id: uuid(),
  category: "One Plus",
  description:
    "Non-fiction is writing that gives information or describes real events, rather than telling a story.",
  image: "https://m.media-amazon.com/images/I/61Io5-ojWUL._AC_UY327_FMwebp_QL65_.jpg"
},
{
  _id: uuid(),
  category: "Realme",
  description:
    "Non-fiction is writing that gives information or describes real events, rather than telling a story.",
  image: "https://m.media-amazon.com/images/I/61SKi94cImL._AC_UY327_FMwebp_QL65_.jpg"
},
];
