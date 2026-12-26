import { Search } from "lucide-react";

export default function SearchBar({ q, search, filter }) {
  return (
    <form
      role="search"
      className="order-last flex w-full items-center gap-2 rounded-full bg-[#f6f6f6] dark:bg-[#262626] border border-neutral-200 dark:border-neutral-700 focus-within:border-primary px-4 h-10 md:h-11 md:order-0 md:flex-1 md:max-w-127.5"
      onSubmit={(e) => {
        e.preventDefault();
        location.hash = "productos";
      }}
    >
      <Search size={19} />
      <input
        className="w-full min-w-0 outline-hidden"
        type="search"
        placeholder="Buscar productos..."
        aria-label="Buscar productos"
        value={q}
        onChange={(e) => {
          search(e.target.value);
          filter(0);
        }}
      />
    </form>
  );
}
