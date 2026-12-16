import { NavLink } from "react-router-dom";

// NavLink adds the class "active" to the link of the current page.
export default function Navbar() {
  return (
    <nav className="navbar">
      <strong>Recipe Box</strong>
      <div className="links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/items">Recipes</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}
