import { createContext, useContext, useState, useEffect } from 'react'

const OrdersContext = createContext()

export function useOrders() {
    const context = useContext(OrdersContext)
    if (!context) {
        throw new Error('useOrders must be used within an OrdersProvider')
    }
    return context
}

export function OrdersProvider({ children }) {
    const [orders, setOrders] = useState(() => {
        const saved = localStorage.getItem('orders')
        return saved ? JSON.parse(saved) : []
    })

    useEffect(() => {
        localStorage.setItem('orders', JSON.stringify(orders))
    }, [orders])

    const createOrder = (cartItems, paymentSummary, deliverySelections, deliveryOptions) => {
        const newOrder = {
            id: crypto.randomUUID(),
            orderDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
            total: `$${(paymentSummary.total / 100).toFixed(2)}`,
            products: cartItems.map(item => {
                const selectedDeliveryId = deliverySelections[item.id] || 1
                const deliveryOption = deliveryOptions.find(o => o.id === selectedDeliveryId)
                const deliveryDate = deliveryOption?.date || 'Tuesday, June 21'

                return {
                    id: item.id,
                    name: item.name,
                    image: item.image,
                    deliveryDate: deliveryDate,
                    quantity: item.quantity,
                    status: 'preparing', // preparing, shipped, delivered
                    progress: 0
                }
            })
        }

        setOrders(prevOrders => [newOrder, ...prevOrders])
        return newOrder.id
    }

    const updateProductStatus = (orderId, productId, status, progress) => {
        setOrders(prevOrders =>
            prevOrders.map(order => {
                if (order.id !== orderId) return order
                return {
                    ...order,
                    products: order.products.map(product => {
                        if (product.id !== productId) return product
                        return { ...product, status, progress }
                    })
                }
            })
        )
    }

    const value = {
        orders,
        createOrder,
        updateProductStatus
    }

    return (
        <OrdersContext.Provider value={value}>
            {children}
        </OrdersContext.Provider>
    )
}

export default OrdersContext
