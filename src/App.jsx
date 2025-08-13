import { useState } from "react";
import PLANTS from "./data";
import PlantList from "./components/PlantList";
import Cart from "./components/Cart";

export default function App() {
  const [cart, setCart] = useState([]);
  function addToCart(plant) {
    setCart((prev) => {
      const found = prev.find((item) => item.id === plant.id);
      if (found) {
        return prev.map((item) =>
          item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...plant, quantity: 1 }];
    })
  }
  function increaseQty(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }
  function decreaseQty(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0)
    )
  }
  return (
    <>
      <h1>Proper Plants</h1>
      <div className="page">
        <PlantList plants={PLANTS} addToCart={addToCart} />
        <Cart cart={cart} decreaseQty={decreaseQty} increaseQty={increaseQty} />
      </div>
    </>
  )
}