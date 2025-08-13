import { useCart } from "../CartContext";
import CartItem from "./CartItem"

export default function Cart() {
  const { cart, increaseQty, decreaseQty } = useCart();
  return (
    <section className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul className="toCart">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          ))}
        </ul>
      )}
    </section>
  );
}