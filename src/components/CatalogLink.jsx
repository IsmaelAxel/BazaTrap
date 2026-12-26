import { ArrowUpRight } from "lucide-react";
import { sheet } from "../config/siteConfig";
export default function CatalogLink({ show }) {
  return (
    <a
      className="inline-flex items-center justify-center gap-4 rounded-[9px] bg-primary px-5 py-4 text-sm md:text-[15px] font-semibold text-white hover:bg-[#992810]"
      href={sheet || "#stock"}
      target={sheet ? "_blank" : undefined}
      rel="noreferrer"
      onClick={(e) => {
        if (!sheet) {
          e.preventDefault();
          show(null);
        }
      }}
    >
      Ver catálogo completo <ArrowUpRight size={19} />
    </a>
  );
}
