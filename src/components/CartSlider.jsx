import { useCart } from "../context/CartContext";

export default function CartSidebar({ open, setOpen }) {
  const { cart, removeFromCart } = useCart();

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-4 flex justify-between border-b">
        <h2 className="font-bold">Your Cart</h2>
        <button onClick={() => setOpen(false)}>❌</button>
      </div>

      <div className="p-3">
        {cart.length === 0 ? (
          <p className="text-gray-500">Cart is empty</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b py-2"
            >
              <div>
                <p>{item.name}</p>
                <p className="text-sm text-gray-500">₹{item.price}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}