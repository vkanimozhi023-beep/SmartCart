
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ProductListing = ({ search = "" }) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const params = useParams();

    useEffect(() => {

        setLoading(true);

        let url = params.category
            ? `https://fakestoreapi.com/products/category/${encodeURIComponent(params.category)}`
            : "https://fakestoreapi.com/products?limit=6&sort=desc";

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to fetch products");
                }
                return response.json();
            })
            .then(data => setProducts(data))
            .catch(error => {
                console.log(error);
                setProducts([]);
            })
            .finally(() => setLoading(false));

    }, [params.category]);

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return (
            <h2 className="product-loading">
                Discovering Products...
            </h2>
        );
    }

    return (

        <div className="listing-page">

            {/* Heading */}

            <div className="listing-heading">

                <p>CURATED JUST FOR YOU</p>

                <h2>
                    {params.category
                        ? params.category
                        : "Explore Our Collection"}
                </h2>

                <span>
                    Discover products that make every moment special.
                </span>

            </div>

            {/* Product Count */}

            <div className="product-count">
                <span>{filteredProducts.length} Products Available</span>
            </div>

            {/* Product Cards */}

            {filteredProducts.length > 0 ? (

                <section className="product-grid">

                    {filteredProducts.map(product => (

                        <div className="product-card" key={product.id}>

                            <div className="product-image">

                                <img
                                    src={product.image}
                                    alt={product.title}
                                />

                                <span className="product-tag">
                                    LUXORA PICK
                                </span>

                            </div>

                            <div className="product-info">

                                <p className="product-category">
                                    {product.category}
                                </p>

                                <h3>{product.title}</h3>

                                <div className="product-rating">
                                    <span>★</span>
                                    {product.rating?.rate || 0}
                                    <small>
                                        ({product.rating?.count || 0})
                                    </small>
                                </div>

                                <div className="product-bottom">

                                    <p className="product-price">
                                        ${Number(product.price).toFixed(2)}
                                    </p>

                                    <Link
                                        to={`/product/${product.id}`}
                                        className="view-button"
                                    >
                                        View Details →
                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))}

                </section>

            ) : (

                <div className="no-products">
                    <h2>No Products Found!</h2>
                    <p>Try searching with another product name.</p>
                    <Link to="/">Explore All Products</Link>
                </div>

            )}

        </div>

    );

};
