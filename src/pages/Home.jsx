import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <>
      <h1>Welcome to my Recipe Box</h1>
      <p>I have <b>{items.length}</b> favourite recipes saved here.</p>
      <Link className="btn" to="/items">See the recipes</Link>
    </>
  );
}
