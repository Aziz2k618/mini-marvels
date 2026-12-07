import P1 from "../assets/products/P1.jpg";
import P2 from "../assets/products/P2.jpg";
import P5 from "../assets/products/P5.jpg";

const products = [
  {
    id: 1,
    name: "Color Pencil Set",
    price: 450, // Regular/original price (Rs.)
    salePrice: null, // Set a lower price to run a sale
    saleStart: null, // Optional: "YYYY-MM-DD"
    saleEnd: null, // Optional: "YYYY-MM-DD"
    category: "Art & Coloring",
    image: P1,
    hoverImage: null,
    link: "/product/color-pencil-set",
    description:"A colorful set of smooth and vibrant pencils, perfect for drawing, coloring, and creative activities.A colorful set of smooth and vibrant pencils, perfect for drawing, coloring, and creative activitiesA colorful set of smooth and vibrant pencils, perfect for drawing, coloring, and creative activitiesA colorful set of smooth and vibrant pencils, perfect for drawing, coloring, and creative activities",
    

    // Fill these fields only with confirmed product information.
    stockStatus: null, // "in-stock" or "out-of-stock"
    colors: [], // Example: ["Yellow", "Blue"]
    isNewArrival: false,
    isBestSeller: false,
    createdAt: null, // Example: "2026-11-20"
  },
  {
    id: 2,
    name: "Creative Notebook",
    price: 550, // Regular/original price (Rs.)
    salePrice: null,
    saleStart: null,
    saleEnd: null,
    category: "Writing Essentials",
    image: P2,
    hoverImage: null,
    link: "/product/creative-notebook",
    description:
      "A fun drawing notebook designed for kids to explore their creativity through sketches, coloring, and artwork.",

    stockStatus: null,
    colors: [],
    isNewArrival: false,
    isBestSeller: false,
    createdAt: null,
  },
  {
    id: 5,
    name: "Painting Set",
    price: 800, // Regular/original price (Rs.)
    salePrice: 400,
    saleStart: null,
    saleEnd: null,
    category: "Art & Coloring",
    image: P5,
    hoverImage: null,
    link: "/product/painting-set",
    description:
      "A complete painting set with brushes, paints, and a palette, perfect for young artists to express their creativity.",

    stockStatus: null,
    colors: [],
    isNewArrival: false,
    isBestSeller: false,
    createdAt: null,
  },
];

export default products;
