import { useCart } from "../CartContext";

export default function CartItem({ item }) {
  const { increaseQty, decreaseQty } = useCart();
  return (
    <li className="toCart2">
      {item.image} {item.name}
      <div className="toCart3">
        <button onClick={() => decreaseQty(item.id)}>-</button>
        {item.quantity}
        <button onClick={() => increaseQty(item.id)}>+</button>
      </div>
    </li>
  );
}