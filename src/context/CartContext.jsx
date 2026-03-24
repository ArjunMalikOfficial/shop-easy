import { createContext, useState } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, deleteDoc, doc } from "firebase/firestore";

// Create Context
export const CartContext = createContext();

// Provider
function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ✅ Add to Cart (User-based)
  const addToCart = async (product) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login first ❗");
        return;
      }

      const docRef = await addDoc(
        collection(db, "users", user.uid, "cart"),
        {
          name: product.name,
          price: product.price,
          image: product.image,
          createdAt: new Date(),
        }
      );

      // optional local state update
      setCart((prev) => [...prev, { ...product, id: docRef.id }]);

      console.log("Added to cart ✅");
    } catch (error) {
      console.log(error);
    }
  };

  // ✅ Remove from Cart
  const removeFromCart = async (id) => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      await deleteDoc(doc(db, "users", user.uid, "cart", id));

      // update local state
      setCart((prev) => prev.filter((item) => item.id !== id));

      console.log("Item removed ❌");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;