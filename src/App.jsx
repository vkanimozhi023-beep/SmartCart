
import { useState, useEffect } from 'react'
import './App.css'
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation
} from 'react-router-dom'

import { ProductListing } from './components/productListing'
import { ProductDetails } from './components/productDetails'
import { Cart } from './components/cart'

function AppContent() {

  const [categories, setCategories] = useState([])
  const [cartItems, setCartItems] = useState([])

  const location = useLocation()

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then(response => response.json())
      .then(data => setCategories(data))
      .catch(error => console.log("Category Error:", error))
  }, [])

  return (
    <div className="app-container">

      {/* Header */}
      <header className="main-header">

        <div className="logo-section">
          <h1>STYLE<span>HUB.</span></h1>
          <p>YOUR STYLE, YOUR STORY</p>
        </div>

        <div className="header-right">
          <Link to="/" className="home-link">Home</Link>

          <Link to="/cart" className="cart-link">
            <span>🛒</span>
            My Cart
            <span className="cart-count">
              {cartItems.length}
            </span>
          </Link>
        </div>

      </header>

      {/* Navigation */}
      <nav className="category-nav">

        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          All Products
        </Link>

        {categories.map(category => (
          <Link
            key={category}
            to={`/categories/${category}`}
            className={
              location.pathname === `/categories/${category}`
                ? "active"
                : ""
            }
          >
            {category}
          </Link>
        ))}

      </nav>

      {/* Main Content */}
      <main className="page-content">

        <Routes>

          <Route
            path="/"
            element={<ProductListing />}
          />

          <Route
            path="/categories/:category"
            element={<ProductListing />}
          />

          <Route
            path="/product/:id"
            element={
              <ProductDetails
                cartItems={cartItems}
                setCartItems={setCartItems}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                setCartItems={setCartItems}
              />
            }
          />

        </Routes>

      </main>

      {/* Footer */}
      <footer className="main-footer">

        <h2>STYLEHUB.</h2>

        <p>Discover Your Perfect Style</p>

        <p>© 2026 StyleHub. All Rights Reserved.</p>

      </footer>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
