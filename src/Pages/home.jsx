// src/pages/Home.jsx
import { useState, useEffect, useContext } from "react";
import { CartContext } from "../Contexts/Cartcontext.jsx";

const Home = () => {
  const [products, setProducts] = useState([]);
  const { cart, setCart } = useContext(CartContext);

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  // Add/Remove toggle
  const handleCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      // Remove from cart
      setCart(cart.filter(item => item.id !== product.id));
    } else {
      // Add with quantity 1
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const isInCart = (product) => cart.some(item => item.id === product.id);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product.id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <img src={product.image} alt={product.title} className="h-40 w-full object-contain mb-4" />
            <h2 className="text-lg font-semibold">{product.title}</h2>
            <p className="text-gray-700 mb-2">${product.price.toFixed(2)}</p>
            <p className="text-gray-500 text-sm mb-4 line-clamp-3">{product.description}</p>

            <button
              onClick={() => handleCart(product)}
              className={`w-full px-4 py-2 rounded text-white ${
                isInCart(product) ? "bg-red-500 hover:bg-red-600" : "bg-blue-600 hover:bg-blue-700"
              } transition`}
            >
              {isInCart(product) ? "Remove from Cart" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
