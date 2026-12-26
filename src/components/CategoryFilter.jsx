import { LayoutGrid, Headphones, House, Zap, HeartPulse } from "lucide-react";
import { groups } from "../data/products";
const icons = [LayoutGrid, Headphones, House, Zap, HeartPulse];

export default function CategoryFilter({ cat, filter }) {
  return (
    <section
      aria-label="Filtrar por categoría"
      className="flex flex-wrap gap-2"
    >
      {groups.map((g, i) => {
        const Icon = icons[i];
        return (
          <button
            className="flex items-center gap-1.5 border border-neutral-200 dark:border-neutral-700 rounded-full px-3 py-2.5 text-xs lg:text-sm lg:px-4 font-semibold aria-pressed:bg-[#121212] aria-pressed:text-white dark:aria-pressed:bg-white dark:aria-pressed:text-black hover:border-primary"
            key={g}
            aria-pressed={cat === i}
            onClick={() => filter(i)}
          >
            <Icon size={16} />
            {g}
          </button>
        );
      })}
    </section>
  );
}
