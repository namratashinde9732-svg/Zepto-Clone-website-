import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="text-center p-20">

      <h1 className="text-5xl text-green-600 mb-5">
        🎉 Order Placed Successfully
      </h1>

      <p className="text-xl">
        Thank You For Shopping With Us.
      </p>

      <p className="mt-3">
        Your order will be delivered shortly.
      </p>

      <Link
        to="/"
        className="inline-block mt-6 bg-purple-600 text-white px-6 py-3 rounded"
      >
        Continue Shopping
      </Link>

    </div>
  );
}