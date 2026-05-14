import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      {/* ##### Footer Area Start ##### */}
      <footer
        className="footer-area footer-area--premium bg-img"
        style={{ backgroundImage: "url(/img/bg-img/3.jpg)" }}
      >
        {/* Main Footer Area */}
        <div className="main-footer-area">
          <div className="container">
            <div className="row">
              {/* Single Footer Widget */}
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="single-footer-widget">
                  <div className="footer-logo mb-30">
                    <Link to="/">
                      <img src="/img/core-img/logo.png" alt />
                    </Link>
                  </div>
                  <p>
                    Discover beautiful indoor plants for every space — from
                    easy-care greens to statement foliage. Browse our shop,
                    learn care tips, and bring a little nature home with Alazea.
                  </p>
                </div>
              </div>
              {/* Single Footer Widget */}
              <div className="col-12 col-sm-6 col-lg-3">
                <div className="single-footer-widget">
                  <div className="widget-title">
                    <h5>QUICK LINK</h5>
                  </div>
                  <nav className="widget-nav">
                    <ul>
                      <li>
                        <Link to="/shop">Shop</Link>
                      </li>
                      <li>
                        <Link to="/">Home</Link>
                      </li>
                      <li>
                        <Link to="/about"> About</Link>
                      </li>
                      <li>
                        <Link to="/contact"> Contact</Link>
                      </li>
                   
                    </ul>
                  </nav>
                </div>
              </div> 
              <div className="col-12 col-sm-6 col-lg-3">
  <div className="single-footer-widget">
    <div className="widget-title">
      <h5>CONTACT</h5>
    </div>

    <div className="contact-information">
      <p>
        <span>Address:</span> 405-407 Vraj Avenue, Above SAM'S Pizza,
        Nr Commerce Six Road, Navrangpura Ahmedabad, 380009
      </p>

      <p>
        <span>Phone:</span> +1 234 122 122
      </p>

      <p>
        <span>Email:</span> info.deercreative@gmail.com
      </p>

      <p>
        <span>Open hours:</span> Mon - Sun: 8 AM to 9 PM
      </p>

      <p>
        <span>Happy hours:</span> Sat: 2 PM to 4 PM
      </p>
    </div>
  </div>
</div>
            </div>
          </div>
        </div>
        {/* Footer Bottom Area */}
        <div className="footer-bottom-area">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="border-line" />
              </div>
              {/* Copywrite Text */}
              <div className="col-12 col-md-6">
                <div className="copywrite-text">
                  <p>
                    ©{" "}
                    {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
                    Copyright © All rights reserved | This  Project is made{" "}
                    <i className="fa fa-heart-o" aria-hidden="true" /> by Pratik
                    Shah
                    {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
                  </p>
                </div>
              </div>
              {/* Footer Nav */}
              <div className="col-12 col-md-6">
                <div className="footer-nav">
                  <nav>
                    <ul>
                      <li>
                        <Link to="/">Home</Link>
                      </li>
                      <li>
                        <Link to="/about">About</Link>
                      </li>
                      <li>
                        <Link to="/contact">Contact</Link>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* ##### Footer Area End ##### */}
    </>
  );
}

export default Footer;
