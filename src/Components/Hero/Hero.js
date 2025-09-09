import React from "react";
import "./Hero.css"
import hand_icon from "../Assets/icons8-hand-96.png"
import hero_image from  "../Assets/banner.png"

const Hero = () => {
    return(
        <div className="hero">
            <div className="hero-left" data-aos="fade-right" data-aos-duration="1000">
                <h2>NEW ARRIVALS ONLY</h2>
                <div>
                    <div className="hero-hand-icon">
                        <p>new</p>
                        <img src={hand_icon} alt="hand-icon" />
                    </div>
                    <p>collection</p>
                    <p>for everyone</p>
                </div>

                {/* دکمه با انیمیشن zoom-in و تاخیر */}
                <div className="hero-latest-btn" data-aos="zoom-in" data-aos-delay="600" data-aos-duration="800">
                    <div>Latest Collection</div>
                </div>
            </div>

            <div className="hero-right" data-aos="fade-left" data-aos-duration="1000">
                <img src={hero_image} alt="hero-image" />
            </div>
        </div>

    );
};

export default Hero;
