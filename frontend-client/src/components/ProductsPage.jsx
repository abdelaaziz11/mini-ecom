import { useState, useEffect } from "react";
import axios from "axios";
import AddProductForm from "./AddProductForm";
import EditProductForm from "./EditProductForm";
import "../styles/ProductsPage.css";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products")
      .then((res) => setProducts(res.data));
  }, []);

  function handleProductCreated(newProduct) {
    setProducts((prev) => [newProduct, ...prev]);
  }

  function handleUpdatedProduct(updated) {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setEditing(null);
  }

  async function handleDelete(id, name) {
    const confirmation = window.confirm(
      `Voulez-vous supprimer le produit "${name}" ?`
    );
    if (!confirmation) return;

    try {
      setDeletingId(id);
      await axios.delete(`http://localhost:3000/api/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert("Impossible de supprimer le produit.");
    } finally {
      setDeletingId(null);
    }
  }

  const filteredProducts = products.filter((p) =>
     p?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-page">
      {editing && (
        <EditProductForm
          product={editing}
          onUpdated={handleUpdatedProduct}
          onCancel={() => setEditing(null)}
        />
      )}

      <AddProductForm onCreated={handleProductCreated} />

      <div className="filter-container">
        <h3>Recherche de produit</h3>

        <div className="filter-controls">
          <input
            type="text"
            placeholder="Écris le nom du produit..."
            value={search}
            className="filter-input"
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="filter-button" type="submit">
            Rechercher
          </button>
        </div>
      </div>

      <h2 className="products-title">Produits</h2>

      <ul className="products-list">
        {filteredProducts.map((p) => (
          <li className="product-card" key={p.id}>
            <img src={p.imageUrl} alt={p.name} className="product-image" />

            <div className="product-info">
              <h3>{p.name}</h3>
              <p className="price">{p.price} $</p>
              <p>
                <strong>Stock:</strong> {p.stock}
              </p>
              <p className="description">{p.description}</p>
            </div>

            <div className="product-actions">
              <button className="btn edit" onClick={() => setEditing(p)}>
                Modifier
              </button>

              <button
                className="btn delete"
                onClick={() => handleDelete(p.id, p.name)}
                disabled={deletingId === p.id}
              >
                {deletingId === p.id ? "Suppression..." : "Supprimer"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
