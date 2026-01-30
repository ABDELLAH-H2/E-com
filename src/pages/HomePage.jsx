import { useState } from 'react'
import Header from '../components/Header'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductsContext'
import { formatPrice } from '../data/products'
import RatingStars from '../components/RatingStars'
import './HomePage.css'

function HomePage() {
    const { products, rateProduct, searchQuery } = useProducts()
    const [addedToCart, setAddedToCart] = useState({})
    const [selectedQuantities, setSelectedQuantities] = useState({})
    const { addToCart, getCartQuantity } = useCart()

    const filteredProducts = products.filter(product => {
        if (!searchQuery) return true
        const query = searchQuery.toLowerCase()
        return (
            product.name.toLowerCase().includes(query) ||
            product.keywords.some(keyword => keyword.toLowerCase().includes(query))
        )
    })

    const handleQuantityChange = (productId, quantity) => {
        setSelectedQuantities(prev => ({
            ...prev,
            [productId]: parseInt(quantity)
        }))
    }

    const handleAddToCart = (productId) => {
        const quantity = selectedQuantities[productId] || 1
        addToCart(productId, quantity)

        // Show "Added" message
        setAddedToCart(prev => ({ ...prev, [productId]: true }))
        setTimeout(() => {
            setAddedToCart(prev => ({ ...prev, [productId]: false }))
        }, 2000)
    }

    return (
        <>
            <Header cartQuantity={getCartQuantity()} />
            <div className="home-page">
                <div className="products-grid">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="product-container">
                            <div className="product-image-container">
                                <img className="product-image" src={product.image} alt={product.name} />
                            </div>

                            <div className="product-name limit-text-to-2-lines">
                                {product.name}
                            </div>

                            <div className="product-rating-container">
                                <RatingStars
                                    rating={product.rating.stars}
                                    interactive={true}
                                    onRate={(newRating) => rateProduct(product.id, newRating)}
                                />
                                <div className="product-rating-count link-primary">
                                    {product.rating.count}
                                </div>
                            </div>

                            <div className="product-price">
                                {formatPrice(product.priceCents)}
                            </div>

                            <div className="product-quantity-container">
                                <select
                                    value={selectedQuantities[product.id] || 1}
                                    onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                                >
                                    {[...Array(10)].map((_, i) => (
                                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="product-spacer"></div>

                            <div className={`added-to-cart ${addedToCart[product.id] ? 'visible' : ''}`}>
                                <img src="/images/icons/checkmark.png" alt="Added" />
                                Added
                            </div>

                            <button
                                className="add-to-cart-button button-primary"
                                onClick={() => handleAddToCart(product.id)}
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default HomePage
