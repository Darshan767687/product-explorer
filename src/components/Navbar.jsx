import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export const Navbar = ({ search, setSearch }) => {
  const { cart } = useContext(CartContext);   // ✅ inside
  const navigate = useNavigate();             // ✅ inside

  return (
    <div className="bg-white shadow-md sticky top-0 z-10">
      <div className="flex items-center justify-between px-6 py-3">
        
        <h1 className="text-xl font-bold text-gray-800 cursor-pointer">
          ShopX
        </h1>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-1/2 px-4 py-2 border rounded-lg"
        />

        <div
          onClick={() => navigate("/cart")}
          className="text-xl cursor-pointer"
        >
          🛒 ({cart.length})
        </div>

      </div>
    </div>
  );
};