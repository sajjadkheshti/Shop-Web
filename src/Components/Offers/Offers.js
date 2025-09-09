import React from "react";
import './Offers.css'
import exclusive_image from '../Assets/a (2).png'

const Offers = () => {
    return (
        <div className="offers">
            <div className="offers-left" data-aos="fade-right" data-aos-duration="1000">
                <h1>Exclusive</h1>
                <h1>Offers For You</h1>
                <p>ONLY ON BEST SELLERS PRODUCT</p>
                <button data-aos="zoom-in" data-aos-delay="600" data-aos-duration="700">Check Now</button>
            </div>
            <div className="offers-right" data-aos="fade-left" data-aos-duration="1000">
                <img src={exclusive_image} alt="exclusive"/>
            </div>
        </div>
    );
};

export default Offers;
