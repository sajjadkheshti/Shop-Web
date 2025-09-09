import React, { useEffect, useState } from "react";
import "./NewCollections.css";
import new_collections from "../Assets/new_collections";
import Item from "../Item/Item";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const NewCollections = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="new-collections" data-aos="fade-up" data-aos-duration="1000">
            <h1>NEW COLLECTION</h1>
            <hr />
            <div className="collections">
                <SkeletonTheme baseColor="#ddd" highlightColor="#f3f3f3">
                    {isLoading
                        ? new_collections.map((_, index) => (
                            <div key={index} className="skeleton-item">
                                <Skeleton height={280} borderRadius={12} />
                                <Skeleton height={18} style={{ marginTop: 10 }} />
                                <Skeleton height={18} width={390} />
                                <Skeleton width={40} height={20} />
                            </div>
                        ))
                        : new_collections.map((item, index) => (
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
                        ))}
                </SkeletonTheme>
            </div>
        </div>
    );
};

export default NewCollections;
