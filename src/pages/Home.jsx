
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Assorted Chocolate Box",
    price: 499,
    category: "Premium Collection",
    image: "/images/assorted-chocolate.png"
  },
  {
    id: 2,
    name: "Dark Chocolate Bar",
    price: 199,
    category: "Dark Chocolate",
    image: "/images/dark-chocolate.png"
  },
  {
    id: 3,
    name: "Milk Chocolate Bar",
    price: 149,
    category: "Milk Chocolate",
    image: "/images/milk-chocolate.png"
  },
  {
    id: 4,
    name: "Hazelnut Pralines",
    price: 399,
    category: "Special Collection",
    image: "/images/hazelnut-pralines.png"
  },
  {
    id: 5,
    name: "White Chocolate Truffles",
    price: 299,
    category: "White Chocolate",
    image: "/images/white-truffles.png"
  },
  {
    id: 6,
    name: "Chocolate Gift Hamper",
    price: 899,
    category: "Gift Collection",
    image: "/images/chocolate-hamper.png"
  }
];

function Home() {
  return (
    <div>

      <section className="hero">
        <div className="hero-content">
          <p>WELCOME TO CHOCO WORLD</p>

          <h1>
            Happiness is <br />
            Homemade <span>Chocolate!</span>
          </h1>

          <p>
            Discover the magical taste of
            premium chocolates made with love.
          </p>

          <a href="#products" className="hero-btn">
            Explore Collection →
          </a>
        </div>
      </section>

      <section className="products-section" id="products">

        <p className="subtitle">
          OUR BEST COLLECTION
        </p>

        <h2>Explore Our Chocolates</h2>

        <p className="description">
          A little sweetness makes every moment special.
        </p>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
              category={product.category}
            />
          ))}
        </div>

      </section>

      <section className="about-section" id="about">
        <h2>Made with Love</h2>
        <p>
          We bring happiness to your day
          with our delicious chocolate collection.
        </p>
      </section>

    </div>
  );
}

export default Home;
