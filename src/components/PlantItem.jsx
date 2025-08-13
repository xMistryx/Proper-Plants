import { useCart } from "../CartContext";

export default function PlantItem({ plant }) {
  const { addToCart } = useCart();
  return (
    <li className="plants3">
      <figure>{plant.image}</figure>
      {plant.name}
      <button onClick={() => addToCart(plant)}>Add to cart</button>
    </li>
  );
}