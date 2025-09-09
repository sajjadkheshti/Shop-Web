import React from "react";
import './NewsLetter.css'

const NewsLetter = () => {
    return (
        <div className="newsletter" data-aos="fade-up" data-aos-duration="1000">
            <h1>Get Exclusive Offers On Your Email</h1>
            <p>Subscribe to your newsletter and stay update</p>

            <div
                className="newsletter-input-container"
                data-aos="zoom-in"
                data-aos-delay="400"
                data-aos-duration="800"
            >
                <input type="email" placeholder="Your Email" />
                <button>Subscribe</button>
            </div>
        </div>
    );
};

export default NewsLetter;
