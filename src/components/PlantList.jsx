import PlantItem from "./PlantItem";

export default function PlantList({ plants, addToCart }) {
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