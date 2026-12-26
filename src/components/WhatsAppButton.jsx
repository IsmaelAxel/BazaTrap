import { FaWhatsapp } from "react-icons/fa";
import { wa } from "../config/siteConfig";
export default function WhatsAppButton({ floating = false }) {
  return (
    <a
      aria-label="Consultar por WhatsApp"
      href={wa}
      target="_blank"
      rel="noreferrer"
      className={
        floating
          ? "fixed bottom-4 right-4 z-10 grid size-13 place-items-center rounded-full bg-[#16bf61] text-white shadow-lg hover:bg-green-600 md:size-15 md:bottom-6 md:right-6"
          : "flex items-center justify-center gap-3 rounded-[9px] bg-primary px-4 py-4 text-sm font-semibold text-white hover:bg-[#992810]"
      }
    >
      <FaWhatsapp size={floating ? 32 : 21} />
      {!floating && "Consultar por WhatsApp"}
    </a>
  );
}
