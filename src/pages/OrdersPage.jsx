import { Link, useNavigate } from 'react-router-dom' // Added useNavigate
import Header from '../components/Header'
import { useCart } from '../context/CartContext'
import { useOrders } from '../context/OrdersContext' // Import useOrders
import { useProducts } from '../context/ProductsContext'
import { useMemo } from 'react'
import './OrdersPage.css'

function OrdersPage() {
    const { getCartQuantity, addToCart } = useCart()
    const { orders } = useOrders() // Use context
    // We might need product details for Buy Again, but orders already have snapshot.
    // However, if we want current product info (like updated image), we might fetch it.
    // For now, let's trust the order snapshot as is typical for order history.

    // To handle "Buy Again", we need to add to cart.
    const navigate = useNavigate()

    const handleBuyAgain = (productId) => {
        addToCart(productId, 1);
        navigate('/checkout'); // Optional: redirect to cart or just stay here
    }

    return (
        <>
            <Header cartQuantity={getCartQuantity()} />
            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                {orders.length === 0 && (
                    <div style={{ padding: '20px' }}>
                        You have no orders yet. <Link to="/" className="link-primary">Go shopping</Link>
                    </div>
                )}

                <div className="orders-grid">
                    {orders.map(order => (
                        <div key={order.id} className="order-container">
                            <div className="order-header">
                                <div className="order-header-left-section">
                                    <div className="order-date">
                                        <div className="order-header-label">Order Placed:</div>
                                        <div>{order.orderDate}</div>
                                    </div>
                                    <div className="order-total">
                                        <div className="order-header-label">Total:</div>
                                        <div>{order.total}</div>
                                    </div>
                                </div>

                                <div className="order-header-right-section">
                                    <div className="order-header-label">Order ID:</div>
                                    <div>{order.id}</div>
                                </div>
                            </div>

                            <div className="order-details-grid">
                                {order.products.map(product => (
                                    <>
                                        <div key={`img-${product.id}`} className="product-image-container">
                                            <img src={product.image} alt={product.name} />
                                        </div>

                                        <div key={`details-${product.id}`} className="product-details">
                                            <div className="product-name">{product.name}</div>
                                            <div className="product-delivery-date">
                                                Arriving on: {product.deliveryDate}
                                            </div>
                                            <div className="product-quantity">
                                                Quantity: {product.quantity}
                                            </div>
                                            <button
                                                className="buy-again-button button-primary"
                                                onClick={() => handleBuyAgain(product.id)}
                                            >
                                                <img className="buy-again-icon" src="/images/icons/buy-again.png" alt="" />
                                                <span className="buy-again-message">Buy it again</span>
                                            </button>
                                        </div>

                                        <div key={`actions-${product.id}`} className="product-actions">
                                            <Link to={`/tracking/${order.id}/${product.id}`}>
                                                <button className="track-package-button button-secondary">
                                                    Track package
                                                </button>
                                            </Link>
                                        </div>
                                    </>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default OrdersPage
