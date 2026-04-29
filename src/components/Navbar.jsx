import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { total } = useContext(CartContext);

  return (
    <nav className="navbar">
      <h1>Pizzería Mamma Mía</h1>
      <p>Total: ${total}</p>
    </nav>
  );
};

export default Navbar;

