import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // ✅ Fetch cart from Firebase
  useEffect(() => {
    const fetchCart = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const querySnapshot = await getDocs(
        collection(db, "users", user.uid, "cart")
      );

      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setCartItems(data);
    };

    fetchCart();
  }, []);

  // ✅ Calculate total
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  // ✅ Place Order
  const placeOrder = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first ❗");
      return;
    }

    if (cartItems.length === 0) {
      alert("Cart is empty ❗");
      return;
    }

    try {
      // 1️⃣ Save order
      await addDoc(collection(db, "users", user.uid, "orders"), {
        items: cartItems,
        total: totalPrice,
        status: "Placed",
        date: new Date(),
      });

      // 2️⃣ Clear cart
      const cartRef = collection(db, "users", user.uid, "cart");

      const snapshot = await getDocs(cartRef);

      const deletePromises = snapshot.docs.map((docItem) =>
        deleteDoc(doc(db, "users", user.uid, "cart", docItem.id))
      );

      await Promise.all(deletePromises);

      alert("Order Placed Successfully 🎉");

      // 3️⃣ Redirect
      navigate("/orders");

    } catch (error) {
      console.log(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h2 className="text-3xl font-bold mb-8">
        Checkout 💳
      </h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded shadow flex justify-between"
              >
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 p-4 bg-white rounded shadow flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>

          {/* Button */}
          <button
            onClick={placeOrder}
            className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;