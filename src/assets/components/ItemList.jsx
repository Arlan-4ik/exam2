import ItemCard from "./ItemCard";

export default function ItemList({ items, onToggleFavorite, onDelete }) {
  return (
    <div>
      <h2>Список</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {items.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            onToggleFavorite={onToggleFavorite}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
