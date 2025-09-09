import React, { useEffect, useState } from "react";
import './Popular.css';
import data_product from "../Assets/data";
import Item from "../Item/Item";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const Popular = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="popular" data-aos="fade-up" data-aos-duration="1000">
            <h1>POPULAR IN WOMAN</h1>
            <hr />
            <div className="popular-item">
                {isLoading ? (
                    <SkeletonTheme baseColor="#dcdcdc" highlightColor="#f3f3f3">
                        {data_product.map((_, index) => (
                            <div key={index} className="item">
                                <Skeleton height={250} />
                                <Skeleton height={20} style={{ marginTop: 10 }} />
                                <div style={{ display: 'flex', gap: '10px', marginTop: 6 }}>
                                    <Skeleton width={60} height={20} />
                                    <Skeleton width={40} height={20} />
                                </div>
                            </div>
                        ))}
                    </SkeletonTheme>
                ) : (
                    data_product.map((item, index) => (
                        <div
                            key={item.id}
                            data-aos="zoom-in"
                            data-aos-delay={index * 150}
                            data-aos-duration="700"
                        >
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
    );
};

export default Popular;
