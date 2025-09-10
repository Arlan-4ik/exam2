export default function ItemCard({ item, onToggleFavorite, onDelete }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "150px" }}>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <button onClick={() => onToggleFavorite(item.id)}>
        {item.isFavorite ? "★" : "☆"}
      </button>
      <button onClick={() => onDelete(item.id)}>Удалить❌</button>
    </div>
  );
}
