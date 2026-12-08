export const products = [
  {
    id: 1,
    title: "Essence Mascara Lash Princess",
    category: "beauty",
    price: 9.99,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
    rating: 2.6,
    reviews: 3,
    description:
      "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
  },
  {
    id: 2,
    title: "Calvin Klein CK One",
    category: "fragrances",
    price: 49.99,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
    rating: 4.2,
    reviews: 12,
    description:
      "Calvin Klein CK One is a classic citrus aromatic fragrance for men and women, perfect for everyday wear.",
  },
  {
    id: 3,
    title: "Annibale Colombo Bed",
    category: "furniture",
    price: 1899.99,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp",
    rating: 4.7,
    reviews: 8,
    description:
      "A luxurious king-size bed with premium upholstery and solid wood frame for elegant bedrooms.",
  },
  {
    id: 4,
    title: "Apple MacBook Pro 14 Inch Space Grey",
    category: "laptops",
    price: 1999.99,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp",
    rating: 4.8,
    reviews: 25,
    description:
      "Apple MacBook Pro with M3 chip, 14-inch Liquid Retina XDR display, built for pro performance.",
  },
  {
    id: 5,
    title: "Blue & Black Check Shirt",
    category: "mens-shirts",
    price: 29.99,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/thumbnail.webp",
    rating: 4.1,
    reviews: 18,
    description:
      "Stylish blue and black checkered formal shirt for men, comfortable cotton blend fabric.",
  },
  {
    id: 6,
    title: "Nike Air Jordan 1 Red And Black",
    category: "mens-shoes",
    price: 149.99,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp",
    rating: 4.9,
    reviews: 40,
    description:
      "Iconic Nike Air Jordan 1 sneakers in red and black colorway, premium leather and cushioned sole.",
  },
  {
    id: 7,
    title: "Rolex Submariner Watch",
    category: "mens-watches",
    price: 13999.99,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/thumbnail.webp",
    rating: 4.9,
    reviews: 6,
    description:
      "Rolex Submariner luxury dive watch with ceramic bezel and automatic movement.",
  },
  {
    id: 8,
    title: "iPhone 5s",
    category: "smartphones",
    price: 199.99,
    thumbnail:
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-5s/thumbnail.webp",
    rating: 4.0,
    reviews: 33,
    description:
      "Apple iPhone 5s with classic design, reliable performance, and compact form factor.",
  },
];

export const getProductById = (id) => products.find((p) => p.id === Number(id));

export const getCategories = () => {
  const cats = [...new Set(products.map((p) => p.category))];
  return [{ name: "All", slug: "all" }, ...cats.map((c) => ({ name: c, slug: c }))];
};
