import React, { useContext, useEffect, useState } from "react";
import './CSS/ShopCategory.css';
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from "../Components/Assets/icons8-expand-arrow-50.png";
import Item from "../Components/Item/Item";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ShopCategory = (props) => {
    const { all_product } = useContext(ShopContext);
    const [isLoading, setIsLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(12);
    const [isLazyLoading, setIsLazyLoading] = useState(false);

    const filteredItems = all_product.filter((item) => item.category === props.categoty);
    const visibleItems = filteredItems.slice(0, visibleCount);
    const loadingItems = isLoading;

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleLoadMore = () => {
        setIsLazyLoading(true);
        setTimeout(() => {
            setVisibleCount((prev) => prev + 12);
            setIsLazyLoading(false);
        }, 1000);
    };

    return (
        <div className="shop-category">
            <img
                className="shopCategory-banner"
                src={props.banner}
                alt="banner"
                data-aos="fade-down"
                data-aos-duration="1000"
            />
            <div className="container" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
                <div className="shopCategory-indexSort">
                    <p><span>Showing {visibleCount > filteredItems.length ? filteredItems.length : visibleCount}</span> out of {filteredItems.length} products</p>
                    <div className="shopCategory-sort">
                        Sort by <img src={dropdown_icon} alt="dropdown" />
                    </div>
                </div>

                <div className="shopCategory-products">
                    <SkeletonTheme baseColor="#e2e2e2" highlightColor="#f5f5f5">
                        {(loadingItems ? filteredItems.slice(0, 12) : visibleItems).map((item, i) =>
                            loadingItems || (isLazyLoading && i >= visibleCount - 12) ? (
                                <div key={i} className="shopCategory-skeleton">
                                    <Skeleton height={250} />
                                    <Skeleton height={20} style={{ marginTop: 10 }} />
                                    <div style={{ display: 'flex', gap: '10px', marginTop: 6 }}>
                                        <Skeleton width={60} height={20} />
                                        <Skeleton width={40} height={20} />
                                    </div>
                                </div>
                            ) : (
                                <div key={item.id} data-aos="zoom-in" data-aos-delay={i * 50} data-aos-duration="600">
                                    <Item
                                        id={item.id}
                                        name={item.name}
                                        image={item.image}
                                        new_price={item.new_price}
                                        old_price={item.old_price}
                                    />
                                </div>
                            )
                        )}
                    </SkeletonTheme>
                </div>

                {!isLoading && visibleCount < filteredItems.length && (
                    <div
                        className="shopCategory-loadMore"
                        data-aos="fade-up"
                        data-aos-delay="1200"
                        data-aos-duration="800"
                        onClick={handleLoadMore}
                    >
                        {isLazyLoading ? 'Loading...' : 'Explore More'}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopCategory;
