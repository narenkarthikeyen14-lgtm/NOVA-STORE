
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        setProducts(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">THE NOVA COLLECTION</span>
          <h1>Find your next<br />favorite thing.</h1>
          <p>Thoughtfully selected products for everyday living.</p>
          <a href="#shop" className="hero-button">Explore Collection</a>
        </div>
        <div className="hero-decoration">N</div>
      </section>

      <section id="shop" className="shop-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR PRODUCTS</span>
            <h2>Explore the collection</h2>
          </div>
          <p>{filteredProducts.length} products</p>
        </div>

        <div className="shop-toolbar">
          <div className="search-box">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="status-message">Loading products...</p>
        ) : error ? (
          <p className="status-message error">{error}</p>
        ) : filteredProducts.length === 0 ? (
          <p className="status-message">No products found. Try another search.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
