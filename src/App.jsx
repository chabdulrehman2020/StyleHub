
import { useEffect, useState } from 'react'
import './App.css'

function App() {

  // Load products from LocalStorage
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('products')

    return savedProducts ? JSON.parse(savedProducts) : [
      { id: 1, name: 'Casual T-Shirt', price: 1500, category: 'Men', image: '👕' },
      { id: 2, name: 'Blue Jeans', price: 2500, category: 'Men', image: '👖' },
      { id: 3, name: 'Summer Dress', price: 3000, category: 'Women', image: '👗' },
      { id: 4, name: 'Winter Jacket', price: 4500, category: 'Men', image: '🧥' }
    ]
  })

  // Save products whenever they change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products))
  }, [products])

  // Form states
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Men')
  const [image, setImage] = useState('')
  const [editId, setEditId] = useState(null)

  // Search state
  const [searchTerm, setSearchTerm] = useState('')

  // Add or Update Product
  function addProduct(event) {
    event.preventDefault()

    if (editId !== null) {

      const updatedProducts = products.map((product) =>
        product.id === editId
          ? {
            ...product,
            name: name,
            price: Number(price),
            category: category,
            image: image || '🛍️'
          }
          : product
      )

      setProducts(updatedProducts)
      setEditId(null)
      alert('Product updated successfully!')

    } else {

      const newProduct = {
        id: Date.now(),
        name: name,
        price: Number(price),
        category: category,
        image: image || '🛍️'
      }

      setProducts([...products, newProduct])
      alert('Product added successfully!')
    }

    setName('')
    setPrice('')
    setCategory('Men')
    setImage('')
  }

  // Edit Product
  function editProduct(product) {
    setEditId(product.id)
    setName(product.name)
    setPrice(product.price)
    setCategory(product.category)
    setImage(product.image)

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete Product
  function deleteProduct(id) {
    const updatedProducts = products.filter(
      (product) => product.id !== id
    )

    setProducts(updatedProducts)

    alert('Product deleted successfully!')
  }

  // Search Products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">StyleHub<span>.</span></h1>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>

        <button className="cart-btn">Cart (0)</button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h2>Discover Your Style</h2>

          <p>
            Find the latest fashion trends at StyleHub.
            Shop your favorite clothing at affordable prices.
          </p>

          <a href="#products" className="shop-btn">
            Shop Now
          </a>
        </div>
      </section>

      {/* Add / Edit Product Form */}
      <section className="add-product">
        <h2>
          {editId !== null ? 'Edit Product' : 'Add New Product'}
        </h2>

        <form onSubmit={addProduct}>

          <input
            type="text"
            placeholder="Enter product name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Enter product price"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            min="1"
            required
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>

          <input
            type="text"
            placeholder="Enter product emoji"
            value={image}
            onChange={(event) => setImage(event.target.value)}
          />

          <button type="submit">
            {editId !== null ? 'Update Product' : 'Add Product'}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditId(null)
                setName('')
                setPrice('')
                setCategory('Men')
                setImage('')
              }}
            >
              Cancel Edit
            </button>
          )}

        </form>
      </section>

      {/* Products Section */}
      <section className="products" id="products">

        <h2>Our Products</h2>
        <p>Explore our latest collection</p>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="search-input"
        />

        <div className="product-container">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>

                <div className="product-image">
                  {product.image}
                </div>

                <h3>{product.name}</h3>

                <p>Rs. {product.price}</p>

                <small>{product.category}</small>

                <br /><br />

                <button onClick={() => editProduct(product)}>
                  Edit Product
                </button>

                <button onClick={() => deleteProduct(product.id)}>
                  Delete Product
                </button>

              </div>
            ))

          ) : (

            <p>No products found!</p>

          )}

        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About StyleHub</h2>

        <p>
          StyleHub is your online clothing store.
          We provide stylish and affordable fashion
          products for everyone.
        </p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 StyleHub. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App
