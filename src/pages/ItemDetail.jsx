import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <>
        <h1>Recipe not found</h1>
        <p>No recipe has the id {id}.</p>
        <Link className="btn" to="/items">Back to the list</Link>
      </>
    );
  }

  return (
    <>
      <div className="card detail">
        <img src={item.image} alt={item.name} />
        <p className="label">{item.category}</p>
        <h1>{item.name}</h1>
        <p>{item.description}</p>
        <p><b>Cooking time:</b> {item.time}</p>
        <p><b>Difficulty:</b> {item.difficulty}</p>
      </div>
      <Link className="btn" to="/items">Back to the list</Link>
    </>
  );
}
