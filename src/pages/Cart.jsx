import { useEffect, useState, useContext } from "react";
import { db, auth } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { CartContext } from "../context/CartContext";

function Cart() {
  const [items, setItems] = useState([]);
  const { removeFromCart } = useContext(CartContext);

  useEffect(() => {
    const fetchCart = async () => {
      const user = auth.currentUser;

      if (!user) return;

      const querySnapshot = await getDocs(
        collection(db, "users", user.uid, "cart")
      );

      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setItems(data);
    };

    fetchCart();
  }, []);

  // 🔥 Calculate Total Price
  const totalPrice = items.reduce((total, item) => total + item.price, 0);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">My Cart 🛒</h2>

      {items.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              className="mb-4 p-4 bg-white shadow rounded flex justify-between items-center"
            >
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}

          {/* 🔥 Total Section */}
          <div className="mt-6 p-4 bg-white shadow rounded">
            <h3 className="text-xl font-bold">
              Total: ₹{totalPrice.toLocaleString()}
            </h3>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;