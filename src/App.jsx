import { useState } from "react";
import Header from "./assets/components/Header";
import ItemList from "./assets/components/ItemList";
import ItemForm from "./assets/components/ItemForm";
import FavoritesList from "./assets/components/FavoritesList";

export default function App() {
  const [items, setItems] = useState([
    { id: 1, title: "Ведьмак 3", description: "RPG", isFavorite: false },
    { id: 2, title: "Cyberpunk 2077", description: "RPG", isFavorite: false },
    { id: 3, title: "Skyrim", description: "Fantasy RPG", isFavorite: false },
    {
      id: 4,
      title: "GTA V",
      description: "Action/Open World",
      isFavorite: false,
    },
    { id: 5, title: "Minecraft", description: "Sandbox", isFavorite: false },
  ]);

  const addItem = (newItem) => {
    setItems([...items, { ...newItem, id: Date.now(), isFavorite: false }]);
  };

  const toggleFavorite = (id) => {
    setItems(
      items.map((i) => (i.id === id ? { ...i, isFavorite: !i.isFavorite } : i))
    );
  };

 
  const deleteItem = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <div className="app">
      <Header />
      <ItemForm onAdd={addItem} />
      <ItemList
        items={items}
        onToggleFavorite={toggleFavorite}
        onDelete={deleteItem}
      />
      <FavoritesList items={items.filter((i) => i.isFavorite)} />
    </div>
  );
}
