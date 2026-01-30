import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { OrdersProvider } from './context/OrdersContext'
import { ProductsProvider } from './context/ProductsContext'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <ProductsProvider>
                <OrdersProvider>
                    <CartProvider>
                        <App />
                    </CartProvider>
                </OrdersProvider>
            </ProductsProvider>
        </BrowserRouter>
    </React.StrictMode>,
)

