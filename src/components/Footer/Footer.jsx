import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.Logo1} alt="" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim
            architecto itaque cumque nulla ex praesentium aspernatur, nostrum
            reprehenderit magnam sint odio qui quas tempora alias, quidem est
            quod magni dolores?
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About as</li>
            <li>Delivery</li>
            <li>privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>777777777</li>
                <li>contact@example.com</li>
            </ul>
        </div>
      </div>
      <p className="footer-copyright">© 2024 Sadak Ka Jayka. All rights reserved.</p>
    </div>
  );
}

export default Footer