import ProductCard from "../components/productcard";
import Button from "../components/button";

const CartPage = ({ cartItems, onClearCart, onPurchase }) => (
  <div className="container mt-3">
    <h2>Cart</h2>
    {cartItems.length === 0 ? <p>Cart is empty</p> :
      <div className="d-flex flex-wrap">
        {cartItems.map(item => <ProductCard key={item.id} product={item} />)}
      </div>
    }
    {cartItems.length > 0 && (
      <div className="mt-3">
        <Button label="Clear Cart" variant="success" onClick={onClearCart} />
        <Button label="Purchase" onClick={onPurchase} />
      </div>
    )}
  </div>
);

export default CartPage;
