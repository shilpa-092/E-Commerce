import { useState } from "react";
import ProductsPage from "../components/productspage";
import CartPage from "../components/cartpage";
import AddressesPage from "../components/addresspage";
import ShoppingListPage from "../components/shoppinglistpage";
import Button from "../components/button";

const BottomTabs = () => {
  const [tab, setTab] = useState("products");
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => setCartItems([...cartItems, product]);

  const purchase = () => {
    alert("Proceeding to Address Screen");
    setTab("addresses");
  };

  const renderScreen = () => {
    switch (tab) {
      case "products":
        return <ProductsPage onAddToCart={addToCart} />;
      case "cart":
        return <CartPage cartItems={cartItems} onClearCart={() => setCartItems([])} onPurchase={purchase} />;
      case "addresses":
        return <AddressesPage />;
      case "list":
        return <ShoppingListPage />;
      default:
        return null;
    }
  };

  const tabColors = {
    products: "btn-primary",
    list: "btn-success",
    addresses: "btn-warning",
  };

  return (
    <div>
      <nav className="navbar navbar-light bg-light justify-content-end">
        <Button label={`Cart (${cartItems.length})`} onClick={() => setTab("cart")} />
      </nav>

      {renderScreen()}

      <nav className="navbar fixed-bottom navbar-light bg-light justify-content-around">
        <Button
          label="Products"
          variant={tab === "products" ? "success" : "secondary"}
          onClick={() => setTab("products")}
        />
        <Button
          label="Shopping List"
          variant={tab === "list" ? "success" : "secondary"}
          onClick={() => setTab("list")}
        />
        <Button
          label="Addresses"
          variant={tab === "addresses" ? "success" : "secondary"}
          onClick={() => setTab("addresses")}
        />
      </nav>
    </div>
  );
};

export default BottomTabs;






