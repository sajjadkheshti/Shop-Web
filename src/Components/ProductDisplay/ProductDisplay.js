import React, { useContext, useState, useEffect } from "react";
import './ProductDisplay.css';
import star_icon from '../Assets/icons8-star-48.png';
import star_dull_icon from '../Assets/icons8-star-50.png';
import { ShopContext } from "../../Context/ShopContext";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ProductDisplay = ({ product }) => {
    const { addToCart } = useContext(ShopContext);
    const [expandedIndex, setExpandedIndex] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // شبیه‌سازی بارگذاری (مثلا 1.5 ثانیه)
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleImageClick = (index) => {
        setExpandedIndex(prev => (prev === index ? null : index));
    };

    if (isLoading) {
        return (
            <div className="productDisplay">
                <div className="productDisplay-left">
                    <div className="productDisplay-img-list">
                        {[0,1,2,3].map((_, i) => (
                            <Skeleton key={i} height={80} width={80} style={{marginRight: '8px', borderRadius: '8px'}} />
                        ))}
                    </div>
                    <div className="productDisplay-img">
                        <Skeleton height={350} width={350} borderRadius={12} />
                    </div>
                </div>

                <div className="productDisplay-right" style={{ flex: 1 }}>
                    <Skeleton height={35} width={`70%`} />
                    <div style={{display: 'flex', alignItems: 'center', margin: '10px 0'}}>
                        {[...Array(5)].map((_, i) => (
                            <Skeleton key={i} circle={true} height={24} width={24} style={{marginRight: 6}} />
                        ))}
                        <Skeleton height={20} width={40} />
                    </div>

                    <div style={{display: 'flex', marginBottom: 10}}>
                        <Skeleton height={25} width={70} style={{marginRight: 10}} />
                        <Skeleton height={25} width={70} />
                    </div>

                    <Skeleton count={3} style={{ marginBottom: 20 }} />

                    <h1><Skeleton height={30} width={120} /></h1>
                    <div style={{display: 'flex', gap: 10, marginBottom: 20}}>
                        {[...Array(5)].map((_, i) => (
                            <Skeleton key={i} height={40} width={40} borderRadius={6} />
                        ))}
                    </div>

                    <Skeleton height={45} width={150} borderRadius={6} />

                    <Skeleton height={20} width={200} style={{marginTop: 20}} />
                    <Skeleton height={20} width={160} style={{marginTop: 10}} />
                </div>
            </div>
        );
    }

    return (
        <div className="productDisplay">
            <div className="productDisplay-left">
                <div className="productDisplay-img-list">
                    {[0, 1, 2, 3].map((i) => (
                        <img
                            key={i}
                            src={product.image}
                            alt={product.name}
                            onClick={() => handleImageClick(i)}
                            className={expandedIndex === i ? "expanded" : ""}
                        />
                    ))}
                </div>

                <div className="productDisplay-img">
                    <img className="productDisplay-main-img" src={product.image} alt={product.name} />
                </div>
            </div>

            <div className="productDisplay-right">
                <h1>{product.name}</h1>
                <div className="productDisplay-right-stars">
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_dull_icon} alt="dull star" />
                    <p>(122)</p>
                </div>

                <div className="productDisplay-right-prices">
                    <div className="productDisplay-right-price-old">${product.old_price}</div>
                    <div className="productDisplay-right-price-new">${product.new_price}</div>
                </div>

                <div className="productDisplay-right-description">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit...
                </div>

                <div className="productDisplay-right-size">
                    <h1>Select Size</h1>
                    <div className="productDisplay-right-sizes">
                        <div>S</div>
                        <div>M</div>
                        <div>L</div>
                        <div>XL</div>
                        <div>XXL</div>
                    </div>
                </div>

                <button onClick={() => addToCart(product.id)}>ADD TO CART</button>

                <p className="productDisplay-right-category">
                    <span>Category :</span> Woman, T-shirt, Crop Top
                </p>
                <p className="productDisplay-right-category">
                    <span>Tags :</span> Modern, Latest
                </p>
            </div>
        </div>
    );
};

export default ProductDisplay;
