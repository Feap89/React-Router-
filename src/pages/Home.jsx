import { useEffect, useState } from "react";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/pizzas")
      .then((res) => res.json())
      .then((data) => setPizzas(data))
      .catch((err) => console.error("Error al cargar pizzas:", err));
  }, []);

  return (
    <div className="pizzas-container">
      {pizzas.map((pizza) => (
        <div key={pizza.id} className="pizza-card">
          <img src={pizza.img} alt={pizza.name} />
          <h3>{pizza.name}</h3>
          <p>Precio: ${pizza.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Home;

