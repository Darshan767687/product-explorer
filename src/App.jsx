import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { ProductDetails } from "./pages/ProductDetails";
import { Cart } from "./pages/Cart";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar search={search} setSearch={setSearch} />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          }
        />

        {/* Details */}
        <Route path="/product/:id" element={<ProductDetails />} />

         {/* Cart List */}
      <Route path="/cart" element={<Cart />} />
      </Routes>
     
    </div>
  );
}

export default App;