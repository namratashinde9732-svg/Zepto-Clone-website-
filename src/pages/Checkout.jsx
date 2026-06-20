import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    mobile: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/success");
  };

  return (
    <div className="max-w-xl mx-auto p-10">

      <h1 className="text-3xl font-bold mb-5">
        Delivery Details
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="border p-2 w-full"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          className="border p-2 w-full"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          className="border p-2 w-full"
          onChange={handleChange}
          required
        />

        <button className="bg-purple-600 text-white px-6 py-2 rounded">
          Place Order
        </button>

      </form>
    </div>
  );
}