import { useState } from "react";
import axios from "axios";
import '../styles/EditProductForm.css'
export default function EditProductForm({ product, onUpdated, onCancel }) {
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);
  const [stock, setStock] = useState(product.stock);
  const [category, setCategory] = useState(product.category);
  const [description, setDescription] = useState(product.description || "");
  const [imageUrl, setImageUrl] = useState(product.imageUrl || "");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!name.trim()) return setError("Le nom du produit est obligatoire.");
      if (price <= 0) return setError("Le prix doit être supérieur à 0.");
      if (stock < 0) return setError("Le stock ne peut pas être négatif.");

      const res = await axios.patch(
        `http://localhost:3000/api/products/${product.id}`,
        {
          name,
          price: Number(price),
          stock: Number(stock),
          category,
          description,
          imageUrl,
        }
      );

      onUpdated(res.data);

    } catch (err) {
      setError("Erreur lors de la modification du produit.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-edit">
      <h3>Modifier le produit</h3>

      <div className="form-grid">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nom" />

        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Prix"
        />

        <input
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          placeholder="Stock"
        />

        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Catégorie"
        />

        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />

        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Image URL"
        />
      </div>

      <div className="edit-buttons">
        <button className="btn save" disabled={loading}>
          {loading ? "Enregistrement..." : "Enregistrer"}
        </button>

        <button type="button" className="btn cancel" onClick={onCancel}>
          Annuler
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
