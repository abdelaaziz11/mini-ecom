import React from "react";

export default function ProductItem({ product }) {

  return (
    <li>
      <strong>{product.name}</strong>
      <p>
        {product.price} $ -- Stock : {product.stock}
      </p>
      <button className="btn-delete" >Modifier</button>
    </li>
  );
}
