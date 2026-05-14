import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import axios from "axios";
import { Link } from "react-router-dom";
import { rapidApiHeaders } from "../api/plantsApi";

function Home() {
  return (
    <>
      <Header />
      <HomeContent />
      <Footer />
    </>
  );
}

function HomeContent() {
  let [allplants, setAllplants] = useState([]);

  async function FetchAllplants() {
    const options = {
      method: "GET",
      url: "https://house-plants2.p.rapidapi.com/all-lite",
      headers: rapidApiHeaders,
    };

    try {
      const response = await axios.request(options);
      console.log(response.data);
      setAllplants(response.data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    FetchAllplants();
  }, []);

  return (
    <>
      <div>
        {/* ##### Hero Area Start ##### */}
        <section className="hero-area">
          <div className="hero-post-slides owl-carousel">
            {/* Single Hero Post */}
            <div className="single-hero-post bg-overlay">
              {/* Post Image */}
              <div
                className="slide-img bg-img"
                style={{ backgroundImage: "url(img/bg-img/1.jpg)" }}
              />
              <div className="container h-100">
                <div className="row h-100 align-items-center">
                  <div className="col-12">
                    {/* Post Content */}
                    <div className="hero-slides-content text-center">
                      <h2>
                        Plants exist in the weather and light rays that surround
                        them
                      </h2>
 
                      <div className="welcome-btn-group">
                        <Link to="/shop" className="btn alazea-btn mr-30">
                          Shop plants
                        </Link>
                        <Link to="/contact" className="btn alazea-btn active">
                          Contact us
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Single Hero Post */}
            <div className="single-hero-post bg-overlay">
              {/* Post Image */}
              <div
                className="slide-img bg-img"
                style={{ backgroundImage: "url(img/bg-img/2.jpg)" }}
              />
              <div className="container h-100">
                <div className="row h-100 align-items-center">
                  <div className="col-12">
                    {/* Post Content */}
                    <div className="hero-slides-content text-center">
                      <h2>
                        Plants exist in the weather and light rays that surround
                        them
                      </h2> 
                      <div className="welcome-btn-group">
                        <Link to="/shop" className="btn alazea-btn mr-30">
                          Shop plants
                        </Link>
                        <Link to="/contact" className="btn alazea-btn active">
                          Contact us
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ##### Hero Area End ##### */}
        {/* ##### Service Area Start ##### */}
        <section className="our-services-area bg-gray section-padding-100-0">
          <div className="container">
            <div className="row">
              <div className="col-12">
                {/* Section Heading */}
                <div className="section-heading text-center">
                  <h2>OUR SERVICES</h2>
                  <p>We provide the perfect service for you.</p>
                </div>
              </div>
            </div>
            <div className="row justify-content-between">
              <div className="col-12 col-lg-5">
                <div className="alazea-service-area mb-100">
                  {/* Single Service Area */}
                  <div
                    className="single-service-area d-flex align-items-center wow fadeInUp"
                    data-wow-delay="100ms"
                  >
                    {/* Icon */}
                    <div className="service-icon mr-30">
                      <img src="img/core-img/s1.png" alt />
                    </div>
                    {/* Content */}
                    <div className="service-content">
                      <h5>Plants Care</h5>
                      <p>
                        In Aenean purus, pretium sito amet sapien denim moste
                        consectet sedoni urna placerat sodales.service its.
                      </p>
                    </div>
                  </div>
                  {/* Single Service Area */}
                  <div
                    className="single-service-area d-flex align-items-center wow fadeInUp"
                    data-wow-delay="300ms"
                  >
                    {/* Icon */}
                    <div className="service-icon mr-30">
                      <img src="img/core-img/s2.png" alt />
                    </div>
                    {/* Content */}
                    <div className="service-content">
                      <h5>Pressure Washing</h5>
                      <p>
                        In Aenean purus, pretium sito amet sapien denim moste
                        consectet sedoni urna placerat sodales.service its.
                      </p>
                    </div>
                  </div>
                  {/* Single Service Area */}
                  <div
                    className="single-service-area d-flex align-items-center wow fadeInUp"
                    data-wow-delay="500ms"
                  >
                    {/* Icon */}
                    <div className="service-icon mr-30">
                      <img src="img/core-img/s3.png" alt />
                    </div>
                    {/* Content */}
                    <div className="service-content">
                      <h5>Tree Service &amp; Trimming</h5>
                      <p>
                        In Aenean purus, pretium sito amet sapien denim moste
                        consectet sedoni urna placerat sodales.service its.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="alazea-video-area bg-overlay mb-100">
                  <img src="img/bg-img/23.jpg" alt />
                  <Link
                    to="http://www.youtube.com/watch?v=7HKoqNJtMTQ"
                    className="video-icon"
                  >
                    <i className="fa fa-play" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ##### Service Area End ##### */}
        {/* ##### About Area Start ##### */}
        <section className="about-us-area section-padding-100-0">
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-12 col-lg-5">
                {/* Section Heading */}
                <div className="section-heading">
                  <h2>ABOUT US</h2>
                  <p>We are leading in the plants service fields.</p>
                </div>
                <p>
                  Quisque orci quam, vulputate non commodo finibus, molestie ac
                  ante. Duis in sceleri quesem. Nulla sit amet varius nunc.
                  Maecenas dui, tempeu ullam corper in.
                </p>
                {/* Progress Bar Content Area */}
                <div className="alazea-progress-bar mb-50">
                  {/* Single Progress Bar */}
                  <div className="single_progress_bar">
                    <p>Office plants</p>
                    <div id="bar1" className="barfiller">
                      <div className="tipWrap">
                        <span className="tip" />
                      </div>
                      <span className="fill" data-percentage={80} />
                    </div>
                  </div>
                  {/* Single Progress Bar */}
                  <div className="single_progress_bar">
                    <p>Field manager</p>
                    <div id="bar2" className="barfiller">
                      <div className="tipWrap">
                        <span className="tip" />
                      </div>
                      <span className="fill" data-percentage={70} />
                    </div>
                  </div>
                  {/* Single Progress Bar */}
                  <div className="single_progress_bar">
                    <p>Landscape design</p>
                    <div id="bar3" className="barfiller">
                      <div className="tipWrap">
                        <span className="tip" />
                      </div>
                      <span className="fill" data-percentage={85} />
                    </div>
                  </div>
                  {/* Single Progress Bar */}
                  <div className="single_progress_bar">
                    <p>Garden Care</p>
                    <div id="bar4" className="barfiller">
                      <div className="tipWrap">
                        <span className="tip" />
                      </div>
                      <span className="fill" data-percentage={65} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="alazea-benefits-area">
                  <div className="row">
                    {/* Single Benefits Area */}
                    <div className="col-12 col-sm-6">
                      <div className="single-benefits-area">
                        <img src="img/core-img/b1.png" alt />
                        <h5>Quality Products</h5>
                        <p>
                          Intiam eu sagittis est, at commodo lacini libero.
                          Praesent dignissim sed odio vel aliquam manta lagorn.
                        </p>
                      </div>
                    </div>
                    {/* Single Benefits Area */}
                    <div className="col-12 col-sm-6">
                      <div className="single-benefits-area">
                        <img src="img/core-img/b2.png" alt />
                        <h5>Perfect Service</h5>
                        <p>
                          Intiam eu sagittis est, at commodo lacini libero.
                          Praesent dignissim sed odio vel aliquam manta lagorn.
                        </p>
                      </div>
                    </div>
                    {/* Single Benefits Area */}
                    <div className="col-12 col-sm-6">
                      <div className="single-benefits-area">
                        <img src="img/core-img/b3.png" alt />
                        <h5>100% Natural</h5>
                        <p>
                          Intiam eu sagittis est, at commodo lacini libero.
                          Praesent dignissim sed odio vel aliquam manta lagorn.
                        </p>
                      </div>
                    </div>
                    {/* Single Benefits Area */}
                    <div className="col-12 col-sm-6">
                      <div className="single-benefits-area">
                        <img src="img/core-img/b4.png" alt />
                        <h5>Environmentally friendly</h5>
                        <p>
                          Intiam eu sagittis est, at commodo lacini libero.
                          Praesent dignissim sed odio vel aliquam manta lagorn.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="border-line" />
              </div>
            </div>
          </div>
        </section>
        {/* ##### About Area End ##### */}
 
 
        {/* ##### Product Area Start ##### */}
        <section className="new-arrivals-products-area bg-gray section-padding-100">
          <div className="container">
            <div className="row">
              <div className="col-12">
                {/* Section Heading */}
                <div className="section-heading text-center">
                  <h2>NEW ARRIVALS</h2>
                  <p>
                    We have the latest products, it must be exciting for you
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              {/* Single Product Area */}
              {allplants.length > 0 ? (
                allplants?.slice(0, 12).map((value, key) => {
                  return (
                    <div className="col-12 col-sm-6 col-lg-3" key={value.id ?? key}>
                      <div
                        className="single-product-area premium-product-card mb-50 wow fadeInUp"
                        data-wow-delay="100ms"
                      >
                        <div className="product-img">
                          <Link to={`/productdetail/${value.id}`}>
                            <img
                              src={value?.Img}
                              alt={
                                value["Common name"]?.[0] ||
                                value["Latin name"] ||
                                "Plant"
                              }
                              className="premium-product-card__img"
                            />
                          </Link>
 
                        </div>
                        <div className="product-info mt-15 text-center">
                          <Link to={`/productdetail/${value.id}`}>
                            <p>{value["Common name"]?.[0]}</p>
                            <p>Latin name · {value["Latin name"]}</p>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="premium-loading-text col-12 text-center">
                  Loading plants…
                </p>
              )}
              <div className="col-12 text-center mt-5">
                <Link to="/shop" className="btn alazea-btn ">
                  View All
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* ##### Product Area End ##### */}
 
 
      </div>
    </>
  );
}
export default Home;
