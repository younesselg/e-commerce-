import { Link } from 'react-router-dom';
import { useCart } from '../components/CartContext';
import './Cart.css';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <span className="cart-empty-icon">🛒</span>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products" className="shop-now-btn">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="cart-title">Shopping Cart</h1>
        <p className="cart-count">{cartItems.length} item(s) in your cart</p>
      </div>

      <div className="cart-container">
        <div className="cart-items-section">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <Link to={`/products/${item.id}`} className="cart-item-image-link">
                <img src={item.image} alt={item.name} className="cart-item-image" />
              </Link>

              <div className="cart-item-details">
                <Link to={`/products/${item.id}`} className="cart-item-name-link">
                  <h3 className="cart-item-name">{item.name}</h3>
                </Link>
                <span className="cart-item-category">{item.category}</span>
                <p className="cart-item-price">${item.price.toFixed(2)} each</p>
              </div>

              <div className="cart-item-quantity">
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              <div className="cart-item-total">
                <span className="item-total-label">Total:</span>
                <span className="item-total-value">${(item.price * item.quantity).toFixed(2)}</span>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                🗑️ Remove
              </button>
            </div>
          ))}

          <button className="clear-cart-btn" onClick={clearCart}>
            Clear Entire Cart
          </button>
        </div>

        <div className="cart-summary-section">
          <h2 className="summary-title">Order Summary</h2>
          
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${getCartTotal()}</span>
          </div>

          <div className="summary-row">
            <span>Shipping:</span>
            <span className="free-shipping">FREE</span>
          </div>

          <div className="summary-row">
            <span>Tax (estimated):</span>
            <span>${(parseFloat(getCartTotal()) * 0.1).toFixed(2)}</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total:</span>
            <span className="total-amount">
              ${(parseFloat(getCartTotal()) * 1.1).toFixed(2)}
            </span>
          </div>

          <button className="checkout-btn">
            Proceed to Checkout
          </button>

          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
