import { useState, useEffect } from "react";
import "./App.css";
import ProductForm from "./component/ProductForm";
import ProductList from "./component/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  const addProduct = async (product) => {
    const res = await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    const newProduct = await res.json();
    setProducts([...products, newProduct]);
  };

  const updateProduct = async (product) => {
    const res = await fetch(`https://dummyjson.com/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    const updated = await res.json();
    setProducts(products.map((p) => (p.id === updated.id ? updated : p)));
    setEditProduct(null);
  };

  const deleteProduct = async (id) => {
    await fetch(`https://dummyjson.com/products/${id}`, {
      method: "DELETE",
    });
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="App">
      <h1>Product CRUD</h1>
      <ProductForm
        addProduct={addProduct}
        updateProduct={updateProduct}
        editProduct={editProduct}
      />
      <ProductList
        products={products}
        setEditProduct={setEditProduct}
        deleteProduct={deleteProduct}
      />
    </div>
  );
}

export default App;
