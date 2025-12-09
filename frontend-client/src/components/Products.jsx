/*import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductItem from "./ProductItem";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError ] = useState("")

  const loadData = () => {
    setLoading(true);

    axios
      .get("http://localhost:3000/api/products")
      .then((res) => setProducts(res.data))
      .catch(() => setError("Erreur"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Products List</h2>
      
      {loading && <p>Chargement...</p>}
      {error && <p>{error}</p>}

      <ul>
        {products.map((p) => (
          <ProductItem key={p.id} product={p} />
        ))}
      </ul>
      <button onClick={loadData}>Recharger</button>
    </div>
  );
};

export default Products;*/
