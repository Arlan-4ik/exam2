import { useState } from "react";

export default function ItemForm({ onAdd }) {
  const [form, setForm] = useState({ title: "", description: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return;
    onAdd(form);
    setForm({ title: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Название"
      />
      <input
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Описание"
      />
      <button type="submit">Добавить✔️</button>
    </form>
  );
}
