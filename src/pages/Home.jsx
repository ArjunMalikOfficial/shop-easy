import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Shoes",
      price: 100,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 120,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Laptop",
      price: 900,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "Backpack",
      price: 60,
      image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      name: "Sunglasses",
      price: 40,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80"
    },
  ];

  return (
    <>
      {/* ❌ Navbar removed */}

      {/* Hero Section */}
      <div className="text-center py-20 bg-gray-100">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to ShopEasy 🛍️
        </h1>

        <p className="mb-6 text-gray-600">
          Best products at best prices
        </p>

        <button
          onClick={() => navigate("/products")}
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Shop Now
        </button>
      </div>

      {/* Featured Products */}
      <div className="py-12 text-center">
        <h2 className="text-3xl font-bold mb-8">
          Featured Products
        </h2>

        <div className="flex flex-wrap justify-center gap-8">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;