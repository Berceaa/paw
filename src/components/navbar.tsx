import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-4 w-full flex flex-row items-center justify-center h-min px-6 z-90 anim-FadeIn">

      <Link to="/" className={`px-4 py-2 rounded-full transition ${location.pathname === "/" ? "bg-blue-500 text-white" : "bg-gray-100" }`}>Home</Link>
      <Link to="/shops" className={`px-4 py-2 rounded-full transition ${location.pathname === "/shops" ? "bg-blue-500 text-white" : "bg-gray-100"}`}>Shops</Link>
      <Link to="/products" className={`px-4 py-2 rounded-full transition ${location.pathname === "/products" ? "bg-blue-500 text-white" : "bg-gray-100" }`}>Products</Link>

    </nav>
  );
}
