import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import { useCart } from '../context/CartContext'
import { useOrders } from '../context/OrdersContext'
import { useMemo } from 'react'
import './TrackingPage.css'

function TrackingPage() {
    const { getCartQuantity } = useCart()
    const { orderId, productId } = useParams()
    const { orders } = useOrders()

    const trackingData = useMemo(() => {
        const order = orders.find(o => o.id === orderId)
        if (!order) return null

        const product = order.products.find(p => p.id === productId)
        if (!product) return null

        return {
            orderDate: order.orderDate,
            ...product
        }
    }, [orders, orderId, productId])

    if (!trackingData) {
        return (
            <>
                <Header cartQuantity={getCartQuantity()} />
                <div className="tracking-page">
                    <div className="page-title">Tracking Information Not Found</div>
                    <Link to="/orders" className="link-primary">Return to Orders</Link>
                </div>
            </>
        )
    }

    // Determine progress bar width
    // preparing = 0-33%, shipped = 34-70%, delivered = 100%
    // default status is preparing
    const status = trackingData.status || 'preparing';
    let progressWidth = '0%';
    let currentStatus = '';

    if (status === 'preparing') {
        progressWidth = '10%';
        currentStatus = 'Preparing';
    } else if (status === 'shipped') {
        progressWidth = '55%';
        currentStatus = 'Shipped';
    } else if (status === 'delivered') {
        progressWidth = '100%';
        currentStatus = 'Delivered';
    }

    return (
        <>
            <Header cartQuantity={getCartQuantity()} />
            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        Arriving on {trackingData.deliveryDate}
                    </div>

                    <div className="product-info">
                        {trackingData.name}
                    </div>

                    <div className="product-info">
                        Quantity: {trackingData.quantity}
                    </div>

                    <img
                        className="product-image"
                        src={trackingData.image}
                        alt="Product"
                    />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${status === 'preparing' ? 'current-status' : ''}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${status === 'shipped' ? 'current-status' : ''}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${status === 'delivered' ? 'current-status' : ''}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: progressWidth }}></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default TrackingPage
