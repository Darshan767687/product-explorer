import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-xl shadow-md p-4 hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer"
    >
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain mb-4"
      />

      <h2 className="text-sm font-semibold text-gray-800">
        {product.title}
      </h2>

      <p className="text-lg font-bold text-blue-600 mt-2">
        ${product.price}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation(); // prevent navigation
          addToCart(product);
        }}
        className="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};