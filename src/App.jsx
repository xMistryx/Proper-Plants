import PLANTS from "./data";
import PlantList from "./components/PlantList";
import Cart from "./components/Cart";

export default function App() {
  return (
    <>
      <h1>Proper Plants</h1>
      <div className="page">
        <PlantList plants={PLANTS} />
        <Cart />
      </div>
    </>
  )
}