import React, { useState, useEffect } from "react";
import './DescriptionBox.css';
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const DescriptionBox = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="descriptionBox">
                <div className="descriptionBox-navigator">
                    <Skeleton width={100} height={30} style={{ marginRight: 10 }} />
                    <Skeleton width={80} height={30} />
                </div>
                <div className="descriptionBox-description">
                    <Skeleton count={5} style={{ marginBottom: 10 }} />
                    <Skeleton count={3} />
                </div>
            </div>
        );
    }

    return (
        <div className="descriptionBox">
            <div className="descriptionBox-navigator">
                <div className="descriptionBox-nav-box">Description</div>
                <div className="descriptionBox-nav-box fade">Reviews</div>
            </div>
            <div className="descriptionBox-description">
                <p>
                    Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Inventore
                    quia quibusdam saepe. Adipisci alias asperiores
                    aspernatur blanditiis eligendi labore,
                    laudantium molestias numquam odit
                    pariatur repellat soluta vel voluptatibus!
                    Libero, voluptate!
                    Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Inventore
                    quia quibusdam saepe. Adipisci alias asperiores
                    aspernatur blanditiis eligendi labore,
                </p>
                <p>
                    Lorem ipsum dolor sit amet, consectetur
                    adipisicing elit. Inventore
                    quia quibusdam saepe. Adipisci alias asperiores
                    aspernatur blanditiis eligendi labore,
                    laudantium molestias numquam odit
                    pariatur repellat soluta vel voluptatibus!
                    Libero, voluptate!
                </p>
            </div>
        </div>
    );
};

export default DescriptionBox;
