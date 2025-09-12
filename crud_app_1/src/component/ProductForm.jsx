import React, { useState, useEffect } from "react";

const ProductForm = ({ addProduct, updateProduct, editProduct }) => {
  const [formData, setFormData] = useState({
    image:"",
    title: "",
    description: "",
    price: "",
  });

  useEffect(() => {
    if (editProduct) {
      setFormData(editProduct);
    }
  }, [editProduct]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editProduct) {
      updateProduct(formData);
    } else {
      addProduct(formData);
    }
    setFormData({ image:"", title: "", description: "", price: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="image"
        value={formData.image}
        onChange={handleChange}
        placeholder="Image URL"
        required
      />
      <input
        type="text"
        name="title"
        value={formData.title}
        placeholder="Product Title"
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="description"
        value={formData.description}
        placeholder="Description"
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="price"
        value={formData.price}
        placeholder="Price"
        onChange={handleChange}
        required
      />
      <button type="submit">{editProduct ? "Update" : "Add"}</button>
    </form>
  );
};

export default ProductForm;
