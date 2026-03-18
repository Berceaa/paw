import { Routes, Route } from "react-router-dom";
import MainPage from "./MainPage.tsx";
import Contact from "./Contact";
import Products from "./Products";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </>
  );
}
