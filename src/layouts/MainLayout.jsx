import { useState } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
export default function MainLayout() {
  const [cat, filter] = useState(0),
    [q, search] = useState("");
  return (
    <>
      <NavBar q={q} search={search} filter={filter} />
      <Outlet context={{ cat, filter, q, search }} />
      <Footer />
      <WhatsAppButton floating />
    </>
  );
}
