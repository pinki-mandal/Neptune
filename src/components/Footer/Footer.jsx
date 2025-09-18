import React from "react";
import "./Footer.css";

const Footer = () => {

    return (
        <footer className="footer-container flex-row justify-around">
            <div>
                <h5>
                    Get to Know Us
                </h5>
                <ul>
                    <li><small>About Smartify</small></li>
                    <li><small>Careers</small></li>
                    <li><small>Press Releases</small></li>
                    <li><small>Smartify Science</small></li>
                </ul>
            </div>
            <div>
                <h5>
                    Make Money with Us
                </h5>
                <ul>
                    <li><small>Sell on Smartify</small></li>
                    <li><small>Shipping</small></li>
                    <li><small>Cancellation & Return</small></li>
                    <li><small>Supply to Smartify</small></li>
                </ul>
            </div>
            <div>
                <h5>
                    Connect with Us:
                </h5>
                <ul>
                    <li><small><a href="https://www.linkedin.com/in/pinki-mandal-67b108239/" target="_blank">LinkedIn</a></small></li>
                    <li><small><a href="https://github.com/pinki-mandal" target="_blank">GitHub</a></small></li>
                    <li><small><a href="https://www.youtube.com/@pinkimandal2998" target="_blank">Youtube</a></small></li>
                    <li><small><a href="https://www.instagram.com/pinkimandal11/" target="_blank">Instagram</a></small></li>
                </ul>
            </div>
            <div>
                <h5>
                    Let Us Help You
                </h5>
                <ul>
                    <li><small>Your Account</small></li>
                    <li><small>Return Center</small></li>
                    <li><small>100% Purchase</small></li>
                    <li><small>Help</small></li>
                    
                    
                </ul>
            </div>
        </footer>
    )
}

export { Footer }