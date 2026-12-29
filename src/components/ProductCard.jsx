import "./ProductCard.css";

function ProductCard({ title, price, rating, image }) {
  return (
    <div className="product-card">
      <img src={image} alt={title} className="product-image" />
      <h3 className="product-title">{title}</h3>
      <div className="product-rating">⭐ {rating}</div>
      <div className="product-price">₹{price.toLocaleString("en-IN")}</div>
      <button className="add-to-cart-btn">Add to Cart</button>
    </div>
  );
}

export default ProductCard;