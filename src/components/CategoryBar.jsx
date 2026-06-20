const categories = [
  "Fruits",
  "Vegetables",
  "Dairy",
  "Snacks",
  "Beverages",
  "Bakery",
  "Beauty",
];

export default function CategoryBar({ setCategory }) {
  return (
    <div className="flex gap-3 overflow-x-auto p-3 bg-gray-100 whitespace-nowrap">
      <button
        onClick={() => setCategory("All")}
        className="px-3 py-1 bg-green-500 text-white rounded"
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="px-3 py-1 bg-white border rounded"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}