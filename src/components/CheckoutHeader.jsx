import { Link } from 'react-router-dom'
import './CheckoutHeader.css'

function CheckoutHeader({ itemCount = 3 }) {
    return (
        <div className="checkout-header">
            <div className="header-content">
                <div className="checkout-header-left-section">
                    <Link to="/">
                        <img className="logo" src="/images/logo-copy.png" alt="Logo" />
                        <img className="mobile-logo" src="/images/mobile-logo.png" alt="Logo" />
                    </Link>
                </div>

                <div className="checkout-header-middle-section">
                    Checkout (<Link className="return-to-home-link" to="/">{itemCount} items</Link>)
                </div>

                <div className="checkout-header-right-section">
                    <img src="/images/icons/checkout-lock-icon.png" alt="Secure" />
                </div>
            </div>
        </div>
    )
}

export default CheckoutHeader
