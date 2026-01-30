import { useState, useEffect } from "react";
import Button from "../components/button";
import { saveData, loadData } from "../utils/storage";

const AddressesPage = () => {
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({ name: "", address: "", city: "", zip: "" });
  const [editingIndex, setEditingIndex] = useState(null); 

  useEffect(() => {
    const saved = loadData("addresses");
    setAddresses(saved);
  }, []);

  const saveAddress = () => {
    if (!form.name || !form.address || !form.city || !form.zip) {
      alert("Please fill all fields");
      return;
    }

    let updated;
    if (editingIndex !== null) {
    
      updated = [...addresses];
      updated[editingIndex] = form;
      setEditingIndex(null);
    } else {
    
      updated = [...addresses, form];
    }

    setAddresses(updated);
    saveData("addresses", updated);
    setForm({ name: "", address: "", city: "", zip: "" });
  };

  const editAddress = (index) => {
    setForm(addresses[index]);
    setEditingIndex(index);
  };

  const deleteAddress = (index) => {
    const updated = addresses.filter((_, i) => i !== index);
    setAddresses(updated);
    saveData("addresses", updated);
  };

  return (
    <div className="container mt-3">
      <h2>Addresses</h2>

      
      {addresses.length === 0 && <p>No addresses saved</p>}
      {addresses.map((a, i) => (
        <div key={i} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded">
          <div>
            {a.name}, {a.address}, {a.city}, {a.zip}
          </div>
          <div>
            <Button label="Edit" variant="secondary" onClick={() => editAddress(i)} />
            <Button label="Delete" variant="danger" onClick={() => deleteAddress(i)} />
          </div>
        </div>
      ))}

    
      <div className="mt-3">
        <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input className="form-control mb-2" placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <input className="form-control mb-2" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
        <input className="form-control mb-2" placeholder="Zip" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })}
        />
        <Button label={editingIndex !== null ? "Update" : "Save"} onClick={saveAddress} />
      </div>
    </div>
  );
};

export default AddressesPage;





