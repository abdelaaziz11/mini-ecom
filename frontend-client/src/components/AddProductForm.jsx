import { useState } from "react";
import axios from "axios";
import '../styles/AddProductForm.css'
export default function AddProductForm({ onCreated }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) return setError("Le nom du produit est obligatoire.");
    if (price <= 0) return setError("Le prix doit être supérieur à 0.");
    if (stock < 0) return setError("Le stock ne peut pas être négatif.");

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:3000/api/products", {
        name,
        price: Number(price),
        stock: Number(stock),
        category,
        description,
        imageUrl,
      });

      onCreated(res.data);

      setName("");
      setPrice("");
      setStock("");
      setCategory("");
      setDescription("");
      setImageUrl("");

    } catch (err) {
      setError(
        err.response?.data?.message || "Erreur lors de l'ajout du produit."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-add">
      <h3>Ajouter un produit</h3>

      <div className="form-grid">
        <input placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Prix" value={price} onChange={(e) => setPrice(e.target.value)} type="number" />
        <input placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} type="number" />
        <input placeholder="Catégorie" value={category} onChange={(e) => setCategory(e.target.value)} />
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input placeholder="Image URL" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
      </div>

      <button className="btn submit" type="submit" disabled={loading}>
        {loading ? "Création..." : "Créer"}
      </button>

      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
