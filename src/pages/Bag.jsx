import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc
} from "firebase/firestore";
import { Link } from "react-router-dom";

function Bag() {
  const [cart, setCart] = useState([]);

  // ✅ Fetch Cart from Firebase
  useEffect(() => {
    const fetchCart = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const querySnapshot = await getDocs(
        collection(db, "users", user.uid, "cart")
      );

      const data = querySnapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));

      setCart(data);
    };

    fetchCart();
  }, []);

  // ✅ Increase Quantity
  const increaseQty = async (id, currentQty) => {
    const user = auth.currentUser;
    if (!user) return;

    await updateDoc(doc(db, "users", user.uid, "cart", id), {
      quantity: currentQty + 1,
    });

    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // ✅ Decrease Quantity
  const decreaseQty = async (id, currentQty) => {
    const user = auth.currentUser;
    if (!user) return;

    if (currentQty <= 1) return;

    await updateDoc(doc(db, "users", user.uid, "cart", id), {
      quantity: currentQty - 1,
    });

    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // ✅ Remove Item
  const removeFromCart = async (id) => {
    const user = auth.currentUser;
    if (!user) return;

    await deleteDoc(doc(db, "users", user.uid, "cart", id));

    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ Total Price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h2 className="text-3xl font-bold mb-8">
        Your Bag 🛍️
      </h2>

      {cart.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-xl text-gray-600">
            Your cart is empty 😔
          </p>
          <Link to="/">
            <button className="mt-4 bg-black text-white px-6 py-2 rounded">
              Continue Shopping
            </button>
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-10">

          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">

            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600">
                      ₹{item.price} × {item.quantity}
                    </p>
                    <p className="font-bold">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-3">

                  <button
                    onClick={() => decreaseQty(item.id, item.quantity)}
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id, item.quantity)}
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}

          </div>

          {/* Summary */}
          <div className="bg-white p-6 rounded-lg shadow h-fit">

            <h3 className="text-xl font-semibold mb-4">
              Order Summary
            </h3>

            <div className="flex justify-between mb-2">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Total Price</span>
              <span className="font-bold">
                ₹{totalPrice}
              </span>
            </div>

            <Link to="/checkout">
              <button className="w-full bg-black text-white py-2 rounded">
                Proceed to Checkout
              </button>
            </Link>

          </div>

        </div>
      )}
    </div>
  );
}

export default Bag;