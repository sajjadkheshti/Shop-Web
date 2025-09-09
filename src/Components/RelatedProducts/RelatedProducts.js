import React, { useState, useEffect } from "react";
import './RelatedProducts.css'
import data_product from "../Assets/data";
import Item from "../Item/Item";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const RelatedProducts = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="relatedProducts" data-aos="fade-up" data-aos-duration="1000">
            <h1>Related Products</h1>
            <hr />
            <div className="relatedProducts-item">
                {isLoading ? (
                    <SkeletonTheme baseColor="#e2e2e2" highlightColor="#f5f5f5">
                        {/*{Array(8).fill(0).map((_, index) => (*/}
                        {/*    <div key={index} style={{ margin: '10px' }}>*/}
                        {/*        <Skeleton height={280} borderRadius={12} />*/}
                        {/*        <Skeleton height={18} style={{ marginTop: 10 }} />*/}
                        {/*        <Skeleton height={18} width={390} />*/}
                        {/*        <Skeleton width={40} height={20} />*/}
                        {/*    </div>*/}
                        {/*))}*/}
                        {data_product.map((_, index) => (
                            <div key={index} style={{ margin: '10px' }}>
                                <Skeleton height={280} borderRadius={12} />
                                <Skeleton height={18} style={{ marginTop: 10 }} />
                                <Skeleton height={18} width={390} />
                                <Skeleton width={40} height={20} />
                            </div>
                        ))}
                    </SkeletonTheme>
                ) : (
                    data_product.map((item, i) => (
                        <div key={item.id} data-aos="zoom-in" data-aos-delay={i * 150} data-aos-duration="700">
                            <Item
                                id={item.id}
                                name={item.name}
                                image={item.image}
                                new_price={item.new_price}
                                old_price={item.old_price}
                            />
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default RelatedProducts;
