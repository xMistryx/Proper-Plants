export default function PlantItem({ plant, addToCart }) {
  return (
    <li className="plants3">
      <figure>{plant.image}</figure>
      {plant.name}
      <button onClick={() => addToCart(plant)}>Add to cart</button>
    </li>
  );
}