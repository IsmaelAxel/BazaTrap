import { ChevronDown, ArrowUpRight } from "lucide-react";
import logo from "../assets/images/logos/bazatrap.png";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import { wa } from "../config/siteConfig";
export default function NavBar({ q, filter, search }) {
  function reset() {
    filter(0);
    search("");
  }
  return (
    <header>
      <nav
        aria-label="Principal"
        className="mx-auto flex w-[89%] max-w-310 flex-wrap items-center justify-between gap-2 py-3 text-[13px] font-semibold md:min-h-22 md:flex-nowrap md:gap-5 md:py-0 md:text-sm"
      >
        <a href="#" onClick={reset}>
          <img
            className="w-28.75 lg:w-39.5"
            src={logo}
            alt="BazaTrap inicio"
          />
        </a>
        <SearchBar q={q} filter={filter} search={search} />
        <a
          className="hidden items-center gap-2 md:flex"
          href="#productos"
          onClick={reset}
        >
          Productos <ChevronDown size={16} />
        </a>
        <a
          className="flex items-center gap-1"
          href={wa}
          target="_blank"
          rel="noreferrer"
        >
          Contacto <ArrowUpRight size={17} />
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
