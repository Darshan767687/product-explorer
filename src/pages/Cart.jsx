import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export const Cart = () => {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Cart is empty</p>
      ) : (
        <div className="grid gap-4">
          {cart.map((item, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-xl shadow flex items-center gap-4"
            >
              <img src={item.image} className="h-20" />
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="text-blue-600 font-bold">${item.price}</p>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="text-right mt-4 text-xl font-bold">
            Total: ${total.toFixed(2)}
          </div>
        </div>
      )}
    </div>
  );
};