import P1 from "../assets/products/P1.jpg";
import P2 from "../assets/products/P2.jpg";
import P5 from "../assets/products/P5.jpg";

/*
  To enable the hover-image effect for a product:
  1. Add a second photo to src/assets/products, for example P1-hover.jpg.
  2. Import it here, for example:
       import P1Hover from "../assets/products/P1-hover.jpg";
  3. Set hoverImage: P1Hover on the matching product.

  Keep hoverImage as null until a real alternate photo is available.
  This prevents broken image requests and avoids showing an unrelated photo.
*/

const products = [
  {
    id: 1,
    name: "Color Pencil Set",
    price: 450,
    category: "Art & Crafts",
    image: P1,
    hoverImage: null,
    link: "/product/color-pencil-set",
    description:
      "A colorful set of smooth and vibrant pencils, perfect for drawing, coloring, and creative activities.",
  },
  {
    id: 2,
    name: "Creative Notebook",
    price: 550,
    category: "Stationery",
    image: P2,
    hoverImage: null,
    link: "/product/creative-notebook",
    description:
      "A fun drawing notebook designed for kids to explore their creativity through sketches, coloring, and artwork.",
  },
  {
    id: 5,
    name: "Painting Set",
    price: 800,
    category: "Art & Crafts",
    image: P5,
    hoverImage: null,
    link: "/product/painting-set",
    description:
      "A complete painting set with brushes, paints, and a palette, perfect for young artists to express their creativity.",
  },
];

export default products;
