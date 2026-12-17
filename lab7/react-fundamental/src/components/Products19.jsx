import { useEffect, useState } from "react";

const Products = () => {
  const [products, setproducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setproducts(data.products);
      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

  return (
  <div className="max-w-7xl mx-auto px-4 py-8">
    <h1 className="text-2xl font-bold text-gray-900 mb-6">
      Total {products.length} Products found
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((item) => (
        <div
          key={item.id}
          className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden"
        >
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-48 object-cover bg-gray-100"
          />

          <div className="p-4 flex flex-col flex-grow">
            <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
              {item.title}
            </h2>

            <p className="text-sm text-gray-500 mt-1 line-clamp-2 flex-grow">
              {item.description}
            </p>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
              <span className="text-xl font-bold text-gray-900">
                ${item.price}
              </span>
              <span className="text-sm font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                ★ {item.rating}
              </span>
            </div>

            <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-medium py-2 px-4 rounded-lg transition-all cursor-pointer">
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
};
export default Products;