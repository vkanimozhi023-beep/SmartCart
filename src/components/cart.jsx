
export const Cart = ({ cartItems, setCartItems }) => {

    const increaseQty = (id) => {
        setCartItems(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        )
    }

    const decreaseQty = (id) => {
        setCartItems(prev =>
            prev.map(item =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        )
    }

    const removeItem = (id) => {
        setCartItems(prev =>
            prev.filter(item => item.id !== id)
        )
    }

    const totalAmount = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )

    return (
        <div className="cart-page">

            <div className="cart-heading">
                <p>YOUR SHOPPING BAG</p>
                <h1>My Cart</h1>
                <span>Review your selected products</span>
            </div>

            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <div className="empty-icon">🛍️</div>
                    <h2>Your Cart is Empty</h2>
                    <p>You haven't added any products yet.</p>
                    <a href="/">Continue Shopping →</a>
                </div>

            ) : (

                <div className="cart-layout">

                    <div className="cart-products">

                        {cartItems.map(item => (

                            <div className="cart-product" key={item.id}>

                                <img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <div className="cart-product-info">

                                    <h3>{item.title}</h3>

                                    <p className="cart-price">
                                        ${Number(item.price).toFixed(2)}
                                    </p>

                                    <div className="quantity-control">

                                        <button onClick={() => decreaseQty(item.id)}>
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button onClick={() => increaseQty(item.id)}>
                                            +
                                        </button>

                                    </div>

                                </div>

                                <div className="cart-product-right">

                                    <h3>
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </h3>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Total Items</span>
                            <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${totalAmount.toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Delivery</span>
                            <span className="free-delivery">FREE</span>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-total">
                            <span>Grand Total</span>
                            <h2>${totalAmount.toFixed(2)}</h2>
                        </div>

                        <button
                            className="checkout-btn"
                            onClick={() => alert("Checkout feature coming soon!")}
                        >
                            PROCEED TO CHECKOUT →
                        </button>

                        <p className="secure-text">
                            ✦ Happy Shopping with LUXORA
                        </p>

                    </div>

                </div>

            )}

        </div>
    )
}
