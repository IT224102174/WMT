import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";
import { createItem } from "../api/itemApi.js";

function AddItemPage() {
  const navigate = useNavigate();

  const handleCreate = async (formData) => {
    try {
      console.log("Sending data to backend:", formData);
      await createItem(formData);
      navigate("/");
    } catch (error) {
      console.error("Failed to create item", error);
      const errorMsg = error.response?.data?.error || error.response?.data?.message || error.message;
      alert(`Failed to create item: ${errorMsg}`);
    }
  };

  return <ItemForm submitText="Add Item" onSubmit={handleCreate} />;
}

export default AddItemPage;