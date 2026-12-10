
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ProductDetails = ({ cartItems, setCartItems }) => {

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);

    const params = useParams();

    useEffect(() => {

        setLoading(true);

        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Product not found");
                }
                return response.json();
            })
            .then(data => setProduct(data))
            .catch(error => console.log(error))
            .finally(() => setLoading(false));

    }, [params.id]);

    const existingItem = cartItems.find(
        item => item.id === product?.id
    );

    const addToCart = () => {

        if (!product) return;

        if (existingItem) {

            setCartItems(prev =>
                prev.map(item =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + quantity
                        }
                        : item
                )
            );

        } else {

            setCartItems(prev => [
                ...prev,
                {
                    ...product,
                    quantity: quantity
                }
            ]);

        }

        alert("Product added to your cart!");

    };

    if (loading) {
        return <h2 className="loading-text">Loading Product...</h2>;
    }

    if (!product) {
        return <h2 className="loading-text">Product not found!</h2>;
    }

    return (

        <div className="details-page">

            <Link to="/" className="back-link">
                ← Continue Shopping
            </Link>

            <div className="details-container">

                {/* Product Image */}

                <div className="details-image">

                    <img
                        src={product.image}
                        alt={product.title}
                    />

                </div>

                {/* Product Information */}

                <div className="details-info">

                    <p className="details-category">
                        {product.category}
                    </p>

                    <h1>{product.title}</h1>

                    <div className="details-rating">
                        <span>★</span>
                        {product.rating?.rate || 0} / 5
                        <small>
                            ({product.rating?.count || 0} Reviews)
                        </small>
                    </div>

                    <div className="details-price">
                        ${Number(product.price).toFixed(2)}
                    </div>

                    <div className="details-divider"></div>

                    <h3>Product Description</h3>

                    <p className="details-description">
                        {product.description}
                    </p>

                    <div className="quantity-section">

                        <label>Quantity:</label>

                        <div className="details-quantity">

                            <button
                                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                            >
                                −
                            </button>

                            <span>{quantity}</span>

                            <button
                                onClick={() => setQuantity(q => q + 1)}
                            >
                                +
                            </button>

                        </div>

                    </div>

                    <button
                        className="add-cart-btn"
                        onClick={addToCart}
                    >
                        {existingItem ? "ADD MORE TO CART" : "ADD TO CART"}
                        &nbsp; →
                    </button>

                    <p className="details-note">
                        ✦ Quality Products | Happy Shopping
                    </p>

                </div>

            </div>

        </div>

    );

};
