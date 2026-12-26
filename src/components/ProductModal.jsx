import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { products, groups } from "../data/products";
import CatalogLink from "./CatalogLink";
import WhatsAppButton from "./WhatsAppButton";
export default function ProductModal({ item, show }) {
  const close = useRef(null);
  useLayoutEffect(() => {
    const root = document.getElementById("root");
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    root.inert = true;
    document.body.style.overflow = "hidden";
    close.current.focus();
    return () => {
      root.inert = false;
      document.body.style.overflow = overflow;
      previous.focus({ preventScroll: true });
    };
  }, [item]);
  function keys(e) {
    if (e.key === "Escape") show(undefined);
    if (e.key !== "Tab") return;
    const links = e.currentTarget.querySelectorAll("button,a");
    const last = links[links.length - 1];
    if (e.shiftKey && e.target === close.current) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && e.target === last) {
      e.preventDefault();
      close.current.focus();
    }
  }
  return createPortal(
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/65 p-3"
      onClick={(e) => {
        if (e.target === e.currentTarget) show(undefined);
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onKeyDown={keys}
        className="relative flex max-h-[90dvh] w-full max-w-115 flex-col gap-4 overflow-y-auto rounded-2xl bg-white p-5 dark:bg-[#171717] *:shrink-0"
      >
        <button
          ref={close}
          aria-label="Cerrar"
          className="absolute right-3 top-3 rounded-full border border-neutral-400 bg-white p-2 dark:bg-[#171717]"
          onClick={() => show(undefined)}
        >
          <X size={20} />
        </button>
        {item && (
          <img
            className="max-h-[34dvh] rounded-lg bg-white object-contain"
            alt={item.name}
            src={item.image}
          />
        )}
        <h2 id="detail-title" className="pr-9 font-anton text-[28px] uppercase">
          {item?.name ?? "Catálogo de prueba"}
        </h2>
        <p>
          {item?.description ??
            "Consultá precios y disponibilidad por WhatsApp."}
        </p>
        {!item && (
          <table className="text-sm">
            <tbody>
              {products.map((product) => (
                <tr key={product.name} className="border-b border-neutral-400">
                  <th scope="row" className="py-2 text-left font-medium">
                    {product.name}
                  </th>
                  <td>{groups[product.category]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <WhatsAppButton />
        {item && <CatalogLink show={show} />}
      </section>
    </div>,
    document.body,
  );
}
