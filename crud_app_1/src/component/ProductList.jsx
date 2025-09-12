import React from "react";

const ProductList = ({ products, setEditProduct, deleteProduct }) => {
  return (
    <div>
      <h2>Product List</h2>
      {products.length === 0 ? (
        <p>No Products Found</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <img src={product.image} alt={product.title} width="100" />
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <p>₹{product.price}</p>
              <br />
              <button onClick={() => setEditProduct(product)}>Edit</button>
              <button onClick={() => deleteProduct(product.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;
