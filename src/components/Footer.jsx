import logo from "../assets/images/logos/bazatrap.png";
import WhatsAppButton from "./WhatsAppButton";
export default function Footer() {
  return (
    <footer className="mt-auto shrink-0 bg-black text-white">
      <div className="mx-auto flex w-[89%] max-w-310 flex-col items-center justify-between gap-4 pt-6 pb-20 md:flex-row md:py-8 md:pr-16">
        <img src={logo} alt="BazaTrap" className="w-36" />
        <small>
          © {new Date().getFullYear()} BazaTrap. Todos los derechos reservados.
        </small>
        <WhatsAppButton />
      </div>
    </footer>
  );
}
