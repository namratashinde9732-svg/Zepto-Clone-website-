import ProductList from "../components/ProductList";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto p-4">
      {/* Hero Section */}
      <div className="bg-purple-100 rounded-lg p-8 mb-8 text-center">
        <h1 className="text-4xl font-bold text-purple-700 mb-4">
          Welcome to Zepto Clone 🛒
        </h1>

        <p className="text-gray-700 text-lg">
          Get your groceries delivered in minutes at your doorstep.
        </p>
      </div>

      {/* Products Section */}
      <h2 className="text-2xl font-bold mb-4">
        Popular Products
      </h2>

      <ProductList />
    </div>
  );
}