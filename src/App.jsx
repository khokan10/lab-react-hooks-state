import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'
import darkModeStyles from './styles/DarkMode.module.css'

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  // TODO: Implement state for cart management

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value)
  }

  return (
    <div className={isDarkMode ? darkModeStyles.dark : darkModeStyles.light}>
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      <DarkModeToggle
        isDarkMode={isDarkMode}
        onToggle={handleToggleDarkMode}
      />

      <div style={{ marginTop: '16px' }}>
        <label htmlFor="category-filter">Filter by Category: </label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={handleCategoryChange}
        >
          <option value="all">All</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
        </select>
      </div>

      <ProductList selectedCategory={selectedCategory} />

      {/* TODO: Implement and render Cart component */}
    </div>
  )
}

export default App
