import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center gap-6">
      <h2>Página no encontrada</h2>
      <Link className="underline" to="/">
        Volver al inicio
      </Link>
    </main>
  );
}
