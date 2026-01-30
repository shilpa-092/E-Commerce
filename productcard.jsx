import Button from "./button";

const ProductCard = ({ product, onAddToCart }) => (
  <div className="card m-2" style={{ width: "14rem", display: "flex", flexDirection: "column" }}>
    
    <div
      style={{
        width: "100%",
        height: "200px",      
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f8f9fa", 
        overflow: "hidden",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",   
        }}
      />
    </div>

   
    <div className="card-body d-flex flex-column justify-content-between flex-grow-1">
      <div>
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">${product.price}</p>
      </div>

      
      {onAddToCart && (
        <div className="mt-auto">
          <Button label="Add to Cart" onClick={() => onAddToCart(product)} />
        </div>
      )}
    </div>
  </div>
);

export default ProductCard;








