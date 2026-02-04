import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../Contexts/Cartcontext.jsx";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <h1 className="text-xl font-bold">Fake Store</h1>
      <div className="space-x-4">
        <Link to="/">Products</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
      </div>
    </nav>
  );
};

export default Navbar;
