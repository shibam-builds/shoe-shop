import { useMemo, useState } from 'react'
import './App.css'
import Login from './login'
import './login.css'

const products = [
  {
    id: 1,
    name: 'The Court Low',
    category: 'Sneakers',
    price: 3490,
    color: 'Ivory / Burgundy',
    image: 'images/sn.jpeg',
    description: 'A clean everyday sneaker with a timeless silhouette and considered detailing.',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'The Heritage Runner',
    category: 'Sneakers',
    price: 4290,
    color: 'Stone / Grey',
    image: 'images/sneaker-02.jpeg',
    description: 'A relaxed retro-inspired runner designed for everyday movement.',
    badge: 'New arrival',
  },
  {
    id: 3,
    name: 'The Chelsea',
    category: 'Boots',
    price: 5990,
    color: 'Dark Espresso',
    image: 'images/chelsea.jpeg',
    description: 'A refined Chelsea boot with a streamlined profile and understated character.',
    badge: '',
  },
  {
    id: 4,
    name: 'The Classic Loafer',
    category: 'Loafers',
    price: 4890,
    color: 'Warm Brown',
    image: 'images/loafer.jpeg',
    description: 'An elegant slip-on silhouette made for smart and relaxed occasions.',
    badge: 'Popular',
  },
  {
    id: 5,
    name: 'The Oxford',
    category: 'Formal',
    price: 5490,
    color: 'Black',
    image: 'images/formal.jpeg',
    description: 'A polished formal shoe with a classic shape and versatile finish.',
    badge: '',
  },
  {
    id: 6,
    name: 'The Everyday',
    category: 'Casual',
    price: 2990,
    color: 'Sand',
    image: 'images/casual.jpeg',
    description: 'An easygoing everyday shoe with a simple, versatile design.',
    badge: '',
  },
  {
    id: 7,
    name: 'The Ribbed Crew',
    category: 'Socks',
    price: 490,
    color: 'Cream',
    image: 'images/socks.jpeg',
    description: 'Soft ribbed everyday socks with a comfortable classic finish.',
    badge: '',
  },
  {
    id: 8,
    name: 'The Minimal Slide',
    category: 'Casual',
    price: 1990,
    color: 'Taupe',
    image: 'images/accesories.jpeg',
    description: 'A minimal slip-on made for effortless everyday comfort.',
    badge: 'New arrival',
  },
]

const categories = [
  'All',
  'Sneakers',
  'Boots',
  'Loafers',
  'Formal',
  'Casual',
  'Socks',
]

const sizes = ['39', '40', '41', '42', '43', '44']

function formatPrice(price) {
  return `₹${price.toLocaleString('en-IN')}`
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [activeProduct, setActiveProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('41')
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [showLogin,setShowLogin]=useState(false)

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' ||
        product.category === activeCategory

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })

    if (sortBy === 'low') {
      result = [...result].sort((a, b) => a.price - b.price)
    }

    if (sortBy === 'high') {
      result = [...result].sort((a, b) => b.price - a.price)
    }

    return result
  }, [activeCategory, search, sortBy])

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  function addToCart(product, size) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.id === product.id && item.size === size
      )

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...currentCart,
        { ...product, size, quantity: 1 },
      ]
    })

    setActiveProduct(null)
    setCartOpen(true)
  }

  function updateQuantity(id, size, change) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  function toggleWishlist(id) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    )
  }

  function openProduct(product) {
    setSelectedSize('41')
    setActiveProduct(product)
  }
  if (showLogin) {
  return <Login onClose={() => setShowLogin(false)} />;
}
  

  return (
    <div className="store">

      {/* Announcement */}
      <div className="announcement">
        A considered collection of everyday footwear.
      </div>

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="brand">
          THE LAST ROOM<span>07</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">Our story</a>
        </nav>

        <div className="nav-actions">
          <button
  className="account-button"
  onClick={() => setShowLogin(true)}
>
  Account
</button>
          <button
            className="wishlist-link"
            onClick={() => setActiveCategory('All')}
            aria-label="Show all products"
          >
            Wishlist ({wishlist.length})
          </button>

          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
          >
            Bag ({cartCount})
          </button>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">THE ART OF EVERYDAY FOOTWEAR</p>

            <h1>
              Made to move.
              <br />
              <em>Made to last.</em>
            </h1>

            <p className="hero-description">
              Thoughtful silhouettes, timeless details and
              everyday essentials. Discover footwear with
              a quieter sense of style.
            </p>

            <a href="#collection" className="hero-link">
              Explore the collection <span>↗</span>
            </a>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400"
              alt="Featured sneaker"
            />
            <span className="hero-caption">
              A NEW PERSPECTIVE ON THE EVERYDAY
            </span>
          </div>

          <div className="hero-index">01 / 04</div>
        </section>

        {/* Collection */}
        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CURATED FOR EVERYDAY</p>
              <h2>The collection<span>.</span></h2>
            </div>

            <p className="collection-note">
              Less, but considered. Explore footwear
              designed to complement your everyday.
            </p>
          </div>

          {/* Category filters */}
          <div className="filter-bar">
            <div className="categories">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category ? 'active' : ''
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="collection-controls">
              <input
                type="search"
                placeholder="Search collection..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product grid */}
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  {product.badge && (
                    <span className="product-badge">
                      {product.badge}
                    </span>
                  )}

                  <button
                    className={`heart-button ${
                      wishlist.includes(product.id) ? 'liked' : ''
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                  >
                    {wishlist.includes(product.id) ? '♥' : '♡'}
                  </button>

                  <button
                    className="quick-view"
                    onClick={() => openProduct(product)}
                  >
                    View product ↗
                  </button>
                </div>

                <div className="product-information">
                  <div>
                    <p className="product-category">
                      {product.category}
                    </p>
                    <h3>{product.name}</h3>
                    <p className="product-color">{product.color}</p>
                  </div>

                  <p className="product-price">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-results">
              <h3>No products found.</h3>
              <p>Try another search or category.</p>
              <button
                onClick={() => {
                  setSearch('')
                  setActiveCategory('All')
                }}
              >
                Clear filters
              </button>
            </div>
          )}

          <p className="results-count">
            SHOWING {filteredProducts.length} OF {products.length} PRODUCTS
          </p>
        </section>

        {/* Brand story */}
        <section className="story" id="about">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1520256862855-398228c41684?w=1200"
              alt="Minimal footwear editorial"
              loading="lazy"
            />
          </div>

          <div className="story-content">
            <p className="eyebrow">A DIFFERENT APPROACH</p>
            <h2>
              Style is found
              <br />
              in the <em>details.</em>
            </h2>
            <p>
              We believe good design doesn't need to
              demand attention. Our collection celebrates
              thoughtful shapes, versatile colours and
              pieces that feel right every day.
            </p>
            <a href="#collection" className="story-link">
              Discover our collection ↗
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div>
          <a href="#home" className="brand footer-brand">
            THE LAST ROOM<span>07</span>
          </a>
          <p>Footwear, thoughtfully considered.</p>
        </div>

        <p>© 2026 THE LAST ROOM 07. All rights reserved.</p>

        <a href="#home">Back to top ↑</a>
      </footer>

      {/* Product detail modal */}
      {activeProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setActiveProduct(null)}
            >
              ×
            </button>

            <div className="modal-image">
              <img
                src={activeProduct.image}
                alt={activeProduct.name}
              />
            </div>

            <div className="modal-information">
              <p className="eyebrow">
                {activeProduct.category}
              </p>

              <h2>{activeProduct.name}</h2>
              <p className="modal-price">
                {formatPrice(activeProduct.price)}
              </p>

              <p>{activeProduct.description}</p>

              <p className="size-heading">SELECT SIZE (EU)</p>

              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={
                      selectedSize === size ? 'selected' : ''
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button
                className="add-to-cart"
                onClick={() =>
                  addToCart(activeProduct, selectedSize)
                }
              >
                Add to bag — {formatPrice(activeProduct.price)}
              </button>

              <p className="modal-note">
                Carefully selected everyday essentials.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Shopping cart drawer */}
      {cartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-heading">
              <h2>Your bag ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)}>
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your bag is currently empty.</p>
                <button
                  onClick={() => setCartOpen(false)}
                >
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div
                      className="cart-item"
                      key={`${item.id}-${item.size}`}
                    >
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>Size: {item.size}</p>
                        <p>{formatPrice(item.price)}</p>

                        <div className="quantity-controls">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, -1)
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>{formatPrice(cartTotal)}</strong>
                  </div>

                  <p>Shipping calculated at checkout.</p>

                  <button
                    className="checkout-button"
                    onClick={() =>
                      alert('Checkout will be added in a future update.')
                    }
                  >
                    Proceed to checkout
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

    </div>
  )
}

export default App