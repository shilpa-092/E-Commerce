import { useState, useEffect } from "react";
import ProductCard from "../components/productcard";
import Button from "../components/button";
import productsData from "../data/dataproducts.json";

const ProductsPage = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    setProducts(productsData);
    setFilteredProducts(productsData);
  }, []);

  const handleSearch = () => {
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  const handleRefresh = () => {
    setProducts(productsData);
    setFilteredProducts(productsData);
    setSearch("");
  };

  return (
    <div className="container mt-3">

      <div className="mb-3 d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Search by name"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Button label="Search" onClick={handleSearch} variant="primary" />
        <Button label="Refresh" onClick={handleRefresh} variant="primary" />
      </div>

      <div className="d-flex flex-wrap">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;









