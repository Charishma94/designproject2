import { useState } from "react";

function ClaimItem({ lostId, foundId }) {

  const [form, setForm] = useState({
    ownerName: "",
    phone: "",
    description: "",
    location: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitClaim = async () => {

    const res = await fetch("http://localhost:5000/api/claims", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        lostId,
        foundId,
        verificationDetails: form,
        userId: localStorage.getItem("userId")
      })
    });

    const data = await res.json();

    alert(data.message);

  };

  return (
    <div>

      <h2>Verify Ownership</h2>

      <input
        name="ownerName"
        placeholder="Owner Name"
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone Number"
        onChange={handleChange}
      />

      <input
        name="location"
        placeholder="Lost Location"
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Describe the item"
        onChange={handleChange}
      />
      
      <button onClick={submitClaim}>
        Submit Claim
      </button>

    </div>
  );
}

export default ClaimItem;