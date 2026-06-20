import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-lg p-3 shadow hover:shadow-lg transition bg-white">

      <img
        src={product.image}
        alt={product.name}
        className="h-24 w-24 object-cover mx-auto"
      />

      <h2 className="font-semibold mt-2 text-center">
        {product.name}
      </h2>

      <p className="text-gray-600 text-center">
        ₹{product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="mt-2 w-full bg-green-500 hover:bg-green-600 text-white py-1 rounded"
      >
        Add to Cart
      </button>

    </div>
  );
}