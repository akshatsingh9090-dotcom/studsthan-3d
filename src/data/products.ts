export const products = [
  {
    id: "surya-sunburst", // ID is now text
    name: "Surya Sunburst",
    path: "/models/sunburststud.glb",
    price: 1500,
    description: "Radiant golden stud inspired by the morning sun."
  },
  {
    id: "surya-kiran",
    name: "Surya Kiran",
    path: "/models/sunburststud.glb",
    price: 1800,
    description: "Sharp and brilliant rays captured in gold."
  },
  {
    id: "surya-uday",
    name: "Surya Uday",
    path: "/models/sunburststud.glb",
    price: 2000,
    description: "The golden glow of the rising sun."
  }
];

export function getProductById(id: string) {
  // We simply match the string directly now (no Number() conversion needed)
  return products.find((product) => product.id === id);
}