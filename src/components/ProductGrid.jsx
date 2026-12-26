import ProductCard from "./ProductCard";
import { products, groups } from "../data/products";
const clean = (value) =>
  value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
export default function ProductGrid({ cat, q, show, reset }) {
  const query = clean(q.trim());
  const matches = products.filter(
    ({ name, category }) =>
      (!cat || cat === category) &&
      clean(name + " " + groups[category]).includes(query),
  );
  if (!matches.length)
    return (
      <p role="status">
        Sin coincidencias.{" "}
        <button className="font-semibold underline" onClick={reset}>
          Ver todos los productos
        </button>
      </p>
    );
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {matches.map((item) => (
        <li key={item.name}>
          <ProductCard item={item} show={show} />
        </li>
      ))}
    </ul>
  );
}
