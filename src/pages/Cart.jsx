import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, setCartItems } = useCart();

  const removeItem = (id) => {
    setCartItems(
      cartItems.filter((item) => item.id !== id)
    );
  };

  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center">
          <h2 className="text-xl mb-4">
            Your Cart is Empty 🛒
          </h2>

          <Link
            to="/"
            className="bg-purple-600 text-white px-5 py-2 rounded"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border p-4 rounded shadow"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded"
                  />

                  <div>
                    <h2 className="font-bold">
                      {item.name}
                    </h2>

                    <p>₹{item.price}</p>

                    <div className="flex gap-3 mt-2">
                      <button
                        onClick={() =>
                          decreaseQty(item.id)
                        }
                        className="bg-gray-300 px-3 rounded"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          increaseQty(item.id)
                        }
                        className="bg-gray-300 px-3 rounded"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    onClick={() =>
                      removeItem(item.id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t pt-4">
            <h2 className="text-2xl font-bold mb-4">
              Total: ₹{totalPrice}
            </h2>

            <Link
              to="/checkout"
              className="bg-green-600 text-white px-6 py-3 rounded"
            >
              Proceed To Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}