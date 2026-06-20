import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartItems = [] } = useCart() || {};

  return (
    <nav className="bg-purple-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">
        Zepto
      </Link>

      <div className="space-x-5">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        <Link to="/cart">
          Cart ({cartItems.length})
        </Link>
      </div>
    </nav>
  );
}