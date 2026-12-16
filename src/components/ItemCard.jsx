import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <article className="card">
      <img src={item.image} alt={item.name} />
      <p className="label">{item.category}</p>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <Link className="more" to={`/items/${item.id}`}>More info</Link>
    </article>
  );
}
