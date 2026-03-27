import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p className="p-6 text-lg">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
      
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 max-w-5xl w-full grid md:grid-cols-2 gap-10">
        
        {/* Image Section */}
        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 object-contain hover:scale-105 transition duration-300"
          />
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-center">
          
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            {product.title}
          </h1>

          <p className="text-2xl text-blue-600 font-semibold mt-4">
            ${product.price}
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed">
            {product.description}
          </p>

          {/* Add to Cart */}
          <button
            onClick={() => addToCart(product)}
            className="mt-6 bg-blue-500 text-white px-6 py-3 rounded-xl text-lg hover:bg-blue-600 transition shadow-md"
          >
            Add to Cart 🛒
          </button>

        </div>

      </div>
    </div>
  );
};