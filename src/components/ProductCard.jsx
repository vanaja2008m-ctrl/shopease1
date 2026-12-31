
function ProductCard({ image, name, price, category }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={image} alt={name} />
      </div>

      <div className="product-info">
        <p className="category">{category}</p>

        <h3>{name}</h3>

        <h4>₹{price}</h4>

        <button>View Details →</button>
      </div>

    </div>
  );
}

export default ProductCard;
