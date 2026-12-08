import { useEffect, useState } from "react";

const API = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

const SAMPLE = [
  { id: 1, name: "Wireless Headphones", price: 2499 },
  { id: 2, name: "Smart Watch", price: 3999 },
  { id: 3, name: "Backpack", price: 1299 },
  { id: 4, name: "Sneakers", price: 2999 },
  { id: 5, name: "Sunglasses", price: 899 },
  { id: 6, name: "Bluetooth Speaker", price: 1799 },
];

const CATEGORIES = ["Electronics", "Fashion", "Home", "Sports"];

const TESTIMONIALS = [
  { name: "Priya", text: "Fast delivery and great quality. Romba happy!" },
  { name: "Arun", text: "Prices super, packaging um nalla irundhuchu." },
  { name: "Meena", text: "Customer support romba helpful. Will buy again." },
];

export default function App() {
  const [products, setProducts] = useState(SAMPLE);
  const [cart, setCart] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    fetch(`${API}/api/products?populate=*`)
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error?.message || "API error");
        if (j.data?.length) {
          setProducts(
            j.data.map((p) => ({
              id: p.id,
              name: p.Name ?? p.name,
              price: p.Price ?? p.price,
              image: p.Image ?? p.image,
            }))
          );
        }
      })
      .catch((e) => console.error("Fetch error:", e));
  }, []);

  const getImg = (p) => {
  const img = Array.isArray(p.image) ? p.image[0] : p.image;

  return img?.url
    ? `${API}${img.url}`
    : `https://placehold.co/400x300?text=${encodeURIComponent(p.name)}`;
};

  const subscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      {/* Navbar */}
      <header className="nav">
        <a href="#home" className="logo">MyShop</a>
        <nav>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <a href="#offer">Offers</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="cart">🛒 {cart}</span>
      </header>

      {/* Hero */}
      <section id="home" className="hero">
        <h1>All Products are in One Place</h1>
        <p>Best quality products, best price, fast delivery.</p>
        <a href="#products" className="btn">Shop Now</a>
      </section>

      {/* Categories */}
      <section id="categories" className="section">
        <h2>Shop by Category</h2>
        <div className="cats">
          {CATEGORIES.map((c) => (
            <div key={c} className="cat">{c}</div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="section alt">
        <h2>Featured Products</h2>
        <div className="grid">
          {products.map((p) => (
            <div className="card" key={p.id}>
              <img src={getImg(p)} alt={p.name} />
              <h3>{p.name}</h3>
              <p className="price">₹{p.price}</p>
              <button onClick={() => setCart(cart + 1)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Offer banner */}
      <section id="offer" className="offer">
        <h2>Mega Sale - 30% OFF</h2>
        <p>Code: <b>SAVE30</b> | Limited time only</p>
      </section>

      {/* Why us */}
      <section className="section">
        <h2>Why Shop With Us</h2>
        <div className="features">
          <div><span>🚚</span><h4>Free Delivery</h4><p>₹999 ku mela orders ku</p></div>
          <div><span>🔒</span><h4>Secure Payment</h4><p>100% safe checkout</p></div>
          <div><span>↩️</span><h4>Easy Returns</h4><p>7 days return policy</p></div>
          <div><span>💬</span><h4>24/7 Support</h4><p>Eppovum help ku ready</p></div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="section alt">
        <h2>Customer Reviews</h2>
        <div className="reviews">
          {TESTIMONIALS.map((t) => (
            <div className="review" key={t.name}>
              <p>"{t.text}"</p>
              <b>- {t.name}</b>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="section newsletter">
        <h2>Get Latest Offers</h2>
        {subscribed ? (
          <p>Thank you! Subscribed ✅</p>
        ) : (
          <form onSubmit={subscribe}>
            <input type="email" required placeholder="Ungal email" value={email}
              onChange={(e) => setEmail(e.target.value)} />
            <button>Subscribe</button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div>
          <h3>MyShop</h3>
          <p>Ungal vizhuthu online store.</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>📧 support@myshop.com</p>
          <p>📞 +94 77 123 4567</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <p><a href="#products">Products</a></p>
          <p><a href="#offer">Offers</a></p>
        </div>
        <p className="copy">© 2026 MyShop. All rights reserved.</p>
      </footer>
    </>
  );
}