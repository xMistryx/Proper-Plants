import { useCart } from "../CartContext";
import PlantItem from "./PlantItem"

export default function PlantList({ plants }) {
  const { addToCart } = useCart();
  return (
    <div className="plants1">
      <h2>Plants</h2>
      <ul className="plants2">
        {plants.map((plant) => (
          <PlantItem
            key={plant.id}
            plant={plant}
            addToCart={addToCart}
          />
        ))}
      </ul>
    </div>
  );
}