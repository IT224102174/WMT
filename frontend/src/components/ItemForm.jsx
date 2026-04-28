import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues || {
      name: "",
      category: "",
      price: null,
      description: "",
      serialnumber: null,
      imageUrl: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const serialNum = parseFloat(formData.serialnumber);
    const priceNum = parseFloat(formData.price);

    if (!formData.serialnumber || isNaN(serialNum) || serialNum <= 0) {
      alert("Serial Number must be a valid number greater than 0");
      return;
    }
    
    if (!formData.price || isNaN(priceNum) || priceNum < 0) {
      alert("Price must be a valid number");
      return;
    }

    onSubmit({
      ...formData,
      price: priceNum,
      serialnumber: serialNum,
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={formData.price ?? ""}
        onChange={handleChange}
        required
      />
      
      <label>Serial Number</label>
      <input
        type="number"
        name="serialnumber"
        value={formData.serialnumber ?? ""}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Image URL</label>
      <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;