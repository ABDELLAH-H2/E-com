import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import CheckoutHeader from '../components/CheckoutHeader'
import { useCart } from '../context/CartContext'
import { useOrders } from '../context/OrdersContext'
import { useProducts } from '../context/ProductsContext'
import { formatPrice } from '../data/products'
import './CheckoutPage.css'

const deliveryOptions = [
    { id: 1, date: 'Tuesday, June 21', price: 'FREE Shipping', priceCents: 0 },
    { id: 2, date: 'Wednesday, June 15', price: '$4.99 - Shipping', priceCents: 499 },
    { id: 3, date: 'Monday, June 13', price: '$9.99 - Shipping', priceCents: 999 }
]

function CheckoutPage() {
    const navigate = useNavigate()
    const { createOrder } = useOrders()
    const { getProduct } = useProducts()
    const { cart, getCartQuantity, updateQuantity, removeFromCart, clearCart } = useCart()

    // Get full product details for cart items
    const cartItems = useMemo(() => {
        return cart.map(item => {
            const product = getProduct(item.productId)
            if (!product) return null
            return {
                ...product,
                quantity: item.quantity,
                deliveryDate: 'Tuesday, June 21'
            }
        }).filter(Boolean)
    }, [cart])

    // State for managing updates
    const [editingId, setEditingId] = useState(null)
    const [updateValue, setUpdateValue] = useState('')

    // Initialize delivery options for each cart item
    const [selectedDelivery, setSelectedDelivery] = useState({})

    // Calculate payment summary
    const paymentSummary = useMemo(() => {
        const itemsTotal = cartItems.reduce((total, item) => {
            return total + (item.priceCents * item.quantity)
        }, 0)

        const shippingTotal = Object.values(selectedDelivery).reduce((total, optionId) => {
            const option = deliveryOptions.find(o => o.id === optionId)
            return total + (option ? option.priceCents : 0)
        }, 0)

        const subtotal = itemsTotal + shippingTotal
        const tax = Math.round(subtotal * 0.10)
        const total = subtotal + tax

        return {
            itemsTotal,
            shippingTotal,
            subtotal,
            tax,
            total,
            itemCount: getCartQuantity()
        }
    }, [cartItems, selectedDelivery, getCartQuantity])

    const handleDeliveryChange = (productId, optionId) => {
        setSelectedDelivery(prev => ({
            ...prev,
            [productId]: optionId
        }))
    }

    const handleDelete = (productId) => {
        removeFromCart(productId)
    }

    const handleUpdateClick = (productId, currentQuantity) => {
        setEditingId(productId)
        setUpdateValue(currentQuantity)
    }

    const handleSaveUpdate = (productId) => {
        const newQuantity = parseInt(updateValue)
        if (!isNaN(newQuantity) && newQuantity >= 0) {
            updateQuantity(productId, newQuantity)
        }
        setEditingId(null)
    }

    const handleCancelUpdate = () => {
        setEditingId(null)
    }

    const handlePlaceOrder = () => {
        createOrder(cartItems, paymentSummary, selectedDelivery, deliveryOptions)
        clearCart()
        navigate('/orders')
    }

    if (cartItems.length === 0) {
        return (
            <>
                <CheckoutHeader itemCount={0} />
                <div className="checkout-page">
                    <div className="page-title">Your cart is empty</div>
                    <p style={{ marginTop: '20px' }}>
                        Add some products from the <a href="/" style={{ color: 'rgb(25, 135, 84)' }}>home page</a> to get started.
                    </p>
                </div>
            </>
        )
    }

    return (
        <>
            <CheckoutHeader itemCount={paymentSummary.itemCount} />
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <div className="order-summary">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item-container">
                                <div className="delivery-date">
                                    Delivery date: {deliveryOptions.find(o => o.id === (selectedDelivery[item.id] || 1))?.date || 'Tuesday, June 21'}
                                </div>

                                <div className="cart-item-details-grid">
                                    <img className="product-image" src={item.image} alt={item.name} />

                                    <div className="cart-item-details">
                                        <div className="product-name">{item.name}</div>
                                        <div className="product-price">{formatPrice(item.priceCents)}</div>
                                        <div className="product-quantity">
                                            {editingId === item.id ? (
                                                <div className="update-quantity-input-container">
                                                    <span>Quantity: </span>
                                                    <input
                                                        className="quantity-input"
                                                        type="number"
                                                        value={updateValue}
                                                        onChange={(e) => setUpdateValue(e.target.value)}
                                                        min="0"
                                                    />
                                                    <span className="save-quantity-link link-primary" onClick={() => handleSaveUpdate(item.id)}>Save</span>
                                                    <span className="delete-quantity-link link-primary" onClick={handleCancelUpdate}>Cancel</span>
                                                </div>
                                            ) : (
                                                <>
                                                    <span>
                                                        Quantity: <span className="quantity-label">{item.quantity}</span>
                                                    </span>
                                                    <span
                                                        className="update-quantity-link link-primary"
                                                        onClick={() => handleUpdateClick(item.id, item.quantity)}
                                                    >
                                                        Update
                                                    </span>
                                                    <span
                                                        className="delete-quantity-link link-primary"
                                                        onClick={() => handleDelete(item.id)}
                                                    >
                                                        Delete
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    <div className="delivery-options">
                                        <div className="delivery-options-title">
                                            Choose a delivery option:
                                        </div>
                                        {deliveryOptions.map(option => (
                                            <div key={option.id} className="delivery-option">
                                                <input
                                                    type="radio"
                                                    className="delivery-option-input"
                                                    name={`delivery-option-${item.id}`}
                                                    checked={(selectedDelivery[item.id] || 1) === option.id}
                                                    onChange={() => handleDeliveryChange(item.id, option.id)}
                                                />
                                                <div>
                                                    <div className="delivery-option-date">{option.date}</div>
                                                    <div className="delivery-option-price">{option.price}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="payment-summary">
                        <div className="payment-summary-title">Payment Summary</div>

                        <div className="payment-summary-row">
                            <div>Items ({paymentSummary.itemCount}):</div>
                            <div className="payment-summary-money">{formatPrice(paymentSummary.itemsTotal)}</div>
                        </div>

                        <div className="payment-summary-row">
                            <div>Shipping &amp; handling:</div>
                            <div className="payment-summary-money">{formatPrice(paymentSummary.shippingTotal)}</div>
                        </div>

                        <div className="payment-summary-row subtotal-row">
                            <div>Total before tax:</div>
                            <div className="payment-summary-money">{formatPrice(paymentSummary.subtotal)}</div>
                        </div>

                        <div className="payment-summary-row">
                            <div>Estimated tax (10%):</div>
                            <div className="payment-summary-money">{formatPrice(paymentSummary.tax)}</div>
                        </div>

                        <div className="payment-summary-row total-row">
                            <div>Order total:</div>
                            <div className="payment-summary-money">{formatPrice(paymentSummary.total)}</div>
                        </div>

                        <button
                            className="place-order-button button-primary"
                            onClick={handlePlaceOrder}
                        >
                            Place your order
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CheckoutPage
