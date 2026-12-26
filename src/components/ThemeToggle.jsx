import { Sun, Moon } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../context/theme";
export default function ThemeToggle() {
  const { dark, theme } = useContext(ThemeContext);
  return (
    <button
      className="grid size-10 place-items-center rounded-full border border-neutral-200 dark:border-neutral-700 hover:border-primary"
      aria-label={dark ? "Modo claro" : "Modo nocturno"}
      onClick={() => {
        theme(!dark);
      }}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
