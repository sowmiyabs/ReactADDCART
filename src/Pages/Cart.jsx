// src/pages/Cart.jsx
import { useContext } from "react";
import { CartContext } from "../Contexts/Cartcontext.jsx";

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);

  const increase = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrease = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 } : item
    ));
  };

  const remove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discounted = total * 0.9; // 10% discount

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between border p-4 rounded">
              <img src={item.image} alt={item.title} className="h-20 w-20 object-contain" />
              <div className="flex-1 mx-4">
                <h2 className="font-semibold">{item.title}</h2>
                <p>${item.price.toFixed(2)}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <button onClick={() => decrease(item.id)} className="px-2 bg-gray-200 rounded">-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increase(item.id)} className="px-2 bg-gray-200 rounded">+</button>
                  <button onClick={() => remove(item.id)} className="px-2 bg-red-500 text-white rounded">Remove</button>
                </div>
              </div>
              <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}

          <div className="text-right mt-4">
            <p className="text-lg">Total: ${total.toFixed(2)}</p>
            <p className="text-xl font-bold">Final Price (10% off): ${discounted.toFixed(2)}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
