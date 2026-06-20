import { useLocation } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function SearchResults() {

  const location = useLocation();

  const query =
    new URLSearchParams(location.search).get("q");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query?.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto p-5">

      <h2 className="text-3xl font-bold mb-5">
        Search Results
      </h2>

      {filteredProducts.length === 0 ? (
        <h3>No Product Found</h3>
      ) : (
        <div className="grid md:grid-cols-4 gap-6">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>
      )}

    </div>
  );
}