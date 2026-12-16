import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

export default function Items() {
  const [search, setSearch] = useState("");

  const visible = items.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <h1>Recipes</h1>
      <input
        className="search"
        type="search"
        aria-label="Search recipes"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Showing {visible.length} of {items.length}</p>

      {visible.length === 0 ? (
        <p className="message">Nothing found. Try another name.</p>
      ) : (
        <div className="grid">
          {visible.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </>
  );
}
