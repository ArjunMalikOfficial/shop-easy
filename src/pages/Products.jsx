import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {

  const { addToCart } = useContext(CartContext);

  const products = [
    {
      id: 1,
      name: "Running Shoes",
      price: 1999,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 1499,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Headphones",
      price: 999,
      image: "https://images.unsplash.com/photo-1518441902110-9c5c8e7d1b4f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "Backpack",
      price: 799,
      image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        All Products 🛍️
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-contain bg-gray-50 rounded-lg mb-4"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/200";
              }}
            />

            <h3 className="font-semibold text-lg text-gray-800">
              {product.name}
            </h3>

            <p className="text-gray-600 mb-3">
              ₹{product.price.toLocaleString()}
            </p>

            <button
              onClick={() => addToCart(product)}
              className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Products;