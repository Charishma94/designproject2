import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ItemDetails() {

  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetchItem();
  }, []);

  const fetchItem = async () => {

    try {

      const res = await fetch(
        `http://localhost:5000/api/found/${id}`
      );

      const data = await res.json();

      setItem(data);

    } catch (error) {

      console.error(error);

    }

  };

  if (!item) return <p style={{padding:"40px"}}>Loading...</p>;

  return (

    <div style={{padding:"40px"}}>

      <h2>Item Details</h2>

      <p><strong>Item Name:</strong> {item.itemName}</p>
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Color:</strong> {item.color || "N/A"}</p>
      <p><strong>Status:</strong> {item.status}</p>

    </div>

  );

}

export default ItemDetails;