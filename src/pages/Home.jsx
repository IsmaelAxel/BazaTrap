import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import HeroBanner from "../components/HeroBanner";
import ProductGrid from "../components/ProductGrid";
import CategoryFilter from "../components/CategoryFilter";
import CatalogLink from "../components/CatalogLink";
import ProductModal from "../components/ProductModal";
export default function Home() {
  const { cat, filter, q, search } = useOutletContext();
  const [selected, show] = useState(undefined);
  return (
    <main className="flex-1">
      {!q && <HeroBanner show={show} />}
      <section
        id="productos"
        aria-labelledby="heading"
        className="mx-auto w-[89%] max-w-310 py-8 md:py-12"
      >
        <header className="mb-7 flex flex-wrap items-center justify-between gap-5">
          {q ? (
            <h1
              id="heading"
              className="font-anton text-3xl uppercase md:text-[38px]"
            >
              Resultados
            </h1>
          ) : (
            <h2
              id="heading"
              className="font-anton text-3xl uppercase tracking-tight md:text-[38px]"
            >
              Nuestros productos
            </h2>
          )}
          <CategoryFilter cat={cat} filter={filter} />
        </header>
        <ProductGrid
          cat={cat}
          q={q}
          show={show}
          reset={() => {
            search("");
            filter(0);
          }}
        />
        <div className="mt-9 flex justify-center">
          <CatalogLink show={show} />
        </div>
      </section>
      {selected !== undefined && <ProductModal item={selected} show={show} />}
    </main>
  );
}
