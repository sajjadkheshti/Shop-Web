import React from "react";
import './Footer.css'
import footer_logo from '../Assets/logo.png'
import whatsapp_logo from '../Assets/icons8-whatsapp-50.png'
import instagram_logo from '../Assets/icons8-instagram-50.png'
import pinterest_logo from '../Assets/icons8-pinterest-50.png'

const Footer = () => {
    return (
        <div className="footer" data-aos="fade-up" data-aos-duration="1000">
            <div className="footer-logo" data-aos="fade-right" data-aos-delay="0">
                <img src={footer_logo} alt="footer-logo" />
                <p>SHOPPER</p>
            </div>

            <ul className="footer-links" data-aos="fade-up" data-aos-delay="200">
                <li>Company</li>
                <li>Products</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

            <div className="footer-social-icon">
                <div className="footer-icon-container" data-aos="zoom-in" data-aos-delay="400">
                    <img src={instagram_logo} alt="instagram" />
                </div>
                <div className="footer-icon-container" data-aos="zoom-in" data-aos-delay="500">
                    <img src={whatsapp_logo} alt="whatsapp" />
                </div>
                <div className="footer-icon-container" data-aos="zoom-in" data-aos-delay="600">
                    <img src={pinterest_logo} alt="pinterest" />
                </div>
            </div>

            <div className="footer-copyright" data-aos="fade" data-aos-delay="700">
                <hr />
                <p>Copyright @ 2024 - All Right Reserved.</p>
            </div>
        </div>
    );
};

export default Footer;
