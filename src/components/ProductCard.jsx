import { ArrowRight } from "lucide-react";
import { groups } from "../data/products";
export default function ProductCard({ item, show }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e4e4e4] hover:border-primary dark:border-[#444] dark:hover:border-[#e44422]">
      <img
        loading="lazy"
        className="aspect-[1.19] w-full bg-white object-contain px-[7.5%] motion-safe:transition-transform motion-safe:group-hover:scale-105"
        src={item.image}
        alt={item.name}
      />
      <p className="mx-[7%] mt-4 text-[11px] font-semibold tracking-widest uppercase opacity-70">
        {groups[item.category]}
      </p>
      <h3 className="mx-[7%] mt-1 mb-4 text-[17px] leading-tight font-bold">
        {item.name}
      </h3>
      <button
        className="mx-[7%] mt-auto mb-5 flex items-center gap-2 text-sm font-semibold text-primary after:absolute after:inset-0 dark:text-[#e44422]"
        aria-label={"Ver detalle de " + item.name}
        onClick={() => show(item)}
      >
        Ver detalle <ArrowRight size={16} />
      </button>
    </article>
  );
}
