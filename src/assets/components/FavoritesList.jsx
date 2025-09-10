import ItemCard from "./ItemCard";

export default function FavoritesList({ items }) {
  return (
    <div>
      <h2>Избранное</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {items.length === 0 && <p>Нет избранных🤦‍♀️</p>}
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
