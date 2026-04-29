import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Home = ({ pizzas }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="cards">
      {pizzas.map((pizza) => (
        <div key={pizza.id} className="card">
          <h3>{pizza.name}</h3>
          <p>${pizza.price}</p>
          <button onClick={() => addToCart(pizza)}>Añadir</button>
        </div>
      ))}
    </div>
  );
};

export default Home;

