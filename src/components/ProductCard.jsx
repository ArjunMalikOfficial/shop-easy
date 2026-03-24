import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  where
} from "firebase/firestore";

function ProductCard({ id, name, price, image }) {
  const [cartItem, setCartItem] = useState(null);

  // ✅ Check if item exists in cart
  useEffect(() => {
    const fetchItem = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(
        collection(db, "users", user.uid, "cart"),
        where("productId", "==", id)
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const docData = snapshot.docs[0];
        setCartItem({ id: docData.id, ...docData.data() });
      }
    };

    fetchItem();
  }, [id]);

  // ✅ Add to Cart
  const addToCart = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first ❗");
      return;
    }

    const docRef = await addDoc(
      collection(db, "users", user.uid, "cart"),
      {
        productId: id,
        name,
        price,
        image,
        quantity: 1,
      }
    );

    setCartItem({
      id: docRef.id,
      productId: id,
      name,
      price,
      image,
      quantity: 1,
    });
  };

  // ✅ Increase Qty
  const increaseQty = async () => {
    const user = auth.currentUser;
    if (!user || !cartItem) return;

    await updateDoc(
      doc(db, "users", user.uid, "cart", cartItem.id),
      {
        quantity: cartItem.quantity + 1,
      }
    );

    setCartItem({
      ...cartItem,
      quantity: cartItem.quantity + 1,
    });
  };

  // ✅ Decrease Qty
  const decreaseQty = async () => {
    const user = auth.currentUser;
    if (!user || !cartItem) return;

    if (cartItem.quantity <= 1) return;

    await updateDoc(
      doc(db, "users", user.uid, "cart", cartItem.id),
      {
        quantity: cartItem.quantity - 1,
      }
    );

    setCartItem({
      ...cartItem,
      quantity: cartItem.quantity - 1,
    });
  };

  return (
    <div className="w-64 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">

      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-44 object-cover transform group-hover:scale-110 transition duration-500"
        />

        <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full">
          Bestseller
        </span>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">
          {name}
        </h3>

        <p className="text-xl font-bold">
          ₹{price}
        </p>

        {/* Add / Controls */}
        {!cartItem ? (
          <button
            onClick={addToCart}
            className="mt-3 w-full bg-black text-white py-2.5 rounded-lg"
          >
            Add to Cart
          </button>
        ) : (
          <div className="mt-3 flex items-center justify-between bg-gray-100 rounded-lg p-1">

            <button
              onClick={decreaseQty}
              className="w-10 h-10 bg-white rounded"
            >
              −
            </button>

            <span>{cartItem.quantity}</span>

            <button
              onClick={increaseQty}
              className="w-10 h-10 bg-white rounded"
            >
              +
            </button>

          </div>
        )}
      </div>
    </div>
  );
}

export default ProductCard;