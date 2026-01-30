import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'
import './Header.css'

function Header({ cartQuantity = 3 }) {
    const { products, setSearchQuery } = useProducts()
    const [localSearch, setLocalSearch] = useState('')
    const [suggestions, setSuggestions] = useState([])
    const navigate = useNavigate()

    const handleSearch = (query = localSearch) => {
        setSearchQuery(query)
        setSuggestions([])
        navigate('/')
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch()
        }
    }

    const handleInputChange = (e) => {
        const value = e.target.value;
        setLocalSearch(value);

        if (value.trim()) {
            const filtered = products.filter(product =>
                product.name.toLowerCase().includes(value.toLowerCase()) ||
                product.keywords.some(k => k.toLowerCase().includes(value.toLowerCase()))
            ).slice(0, 5); // Limit to 5 suggestions
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }
    };

    const handleSuggestionClick = (productName) => {
        setLocalSearch(productName);
        handleSearch(productName);
    }

    return (
        <header className="header">
            <div className="left-section">
                <Link to="/" className="header-link">
                    <img className="logo" src="/images/logo-copy.png" alt="Logo" />
                    <img className="mobile-logo" src="/images/logo-copy.png" alt="Logo" />
                    <span className="brand-name">Abdellah alioua</span>
                </Link>
            </div>

            <div className="middle-section">
                <div className="search-container">
                    <input
                        className="search-bar"
                        type="text"
                        placeholder="Search"
                        value={localSearch}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        onBlur={() => setTimeout(() => setSuggestions([]), 200)} // Delay to allow click
                    />
                    {suggestions.length > 0 && (
                        <div className="search-dropdown">
                            {suggestions.map(product => (
                                <div
                                    key={product.id}
                                    className="search-suggestion-item"
                                    onClick={() => handleSuggestionClick(product.name)}
                                >
                                    {product.name}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <button className="search-button" onClick={() => handleSearch()}>
                    <img className="search-icon" src="/images/icons/search-icon.png" alt="Search" />
                </button>
            </div>

            <div className="right-section">
                <Link className="orders-link header-link" to="/orders">
                    <span className="orders-text">Orders</span>
                </Link>

                <Link className="cart-link header-link" to="/checkout">
                    <img className="cart-icon" src="/images/icons/cart-icon.png" alt="Cart" />
                    <div className="cart-quantity">{cartQuantity}</div>
                    <div className="cart-text">Cart</div>
                </Link>
            </div>
        </header>
    )
}

export default Header
