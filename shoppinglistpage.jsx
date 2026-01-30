import { useState, useEffect } from "react";
import Button from "../components/button";
import { saveData, loadData } from "../utils/storage";

const ShoppingListPage = () => {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => setItems(loadData("shoppingList")), []);

  const addItem = () => {
    if(input.trim() === "") return;
    const updated = [...items, input];
    setItems(updated);
    saveData("shoppingList", updated);
    setInput("");
  };

  return (
    <div className="container mt-3">
      <h2>Shopping List</h2>
      <div className="input-group mb-3">
        <input type="text" className="form-control" placeholder="Add item" value={input} onChange={e => setInput(e.target.value)} />
        <Button label="Add" onClick={addItem} />
      </div>
      <ul className="list-group">
        {items.map((item, i) => <li className="list-group-item" key={i}>{item}</li>)}
      </ul>
    </div>
  );
};

export default ShoppingListPage;
