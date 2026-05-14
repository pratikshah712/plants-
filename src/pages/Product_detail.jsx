import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { rapidApiHeaders } from "../api/plantsApi";

function Product_detail() {
  return (
    <>
      <Header />
      <Product_detail_content />
      <Footer />
    </>
  );
}

function Product_detail_content() {
  let [singleplant, setSingleplant] = useState();
  let { id } = useParams();
  async function fetchSinglePlant() {
    const options = {
      method: "GET",
      url: `https://house-plants2.p.rapidapi.com/id/${id}`,
      headers: rapidApiHeaders,
    };

    try {
      const response = await axios.request(options);
      console.log(response.data);
      setSingleplant(response.data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    fetchSinglePlant();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [id]);
  return (
    <>
      <div>
        {/* ##### Breadcrumb Area Start ##### */}
        <div className="breadcrumb-area premium-breadcrumb">
          <div
            className="top-breadcrumb-area bg-img bg-overlay d-flex align-items-center justify-content-center"
            style={{ backgroundImage: "url(/img/bg-img/24.jpg)" }}
          >
            <h2>Plant details</h2>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-12">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                      <Link to="/">
                        <i className="fa fa-home" /> Home
                      </Link>
                    </li>
                    <li className="breadcrumb-item">
                      <Link to="/shop">Shop</Link>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                      Details
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
        {/* ##### Breadcrumb Area End ##### */}
        {/* ##### Single Product Details Area Start ##### */}
        {
          <section className="single_product_details_area mb-50">
            <div className="produts-details--content mb-50">
              <div className="container">
                <div className="row justify-content-between">
                  <div className="col-12 col-md-6 col-lg-5">
                    <div className="single_product_thumb">
                      <div
                        id="product_details_slider"
                        className="carousel slide"
                        data-ride="carousel"
                      >
                        <div className="carousel-inner">
                          <div className="carousel-item active">
                            <a
                              className="product-img"
                              href="img/bg-img/49.jpg"
                              title="Product Image"
                            >
                              <img
                                className="d-block w-100 premium-product-detail-img"
                                src={singleplant?.Img}
                                alt={
                                  singleplant?.["Common name"]?.[0] ||
                                  singleplant?.["Latin name"] ||
                                  "Plant photo"
                                }
                              />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="single_product_desc">
                      <h4 className="title">
                        Latin Name : {singleplant?.["Latin name"]}
                      </h4>
                      <h4 className="title">
                        {singleplant?.["Common name"][0]}
                      </h4>

                      <div className="short_overview">
                        <p>
                          Description :
                          {singleplant?.Watering ? singleplant?.Watering : "NA"}
                        </p>
                      </div>

                      <div className="products--meta">
                        <p>
                          <span>Growth:</span>
                          <span>{singleplant?.Growth}</span>
                        </p>
                        <p>
                          <span>Category:</span>
                          <span>{singleplant?.Categories}</span>
                        </p>
                        <p>
                          <span>Use:</span>
                          <span>
                            <ol>
                              <li> -{singleplant?.Use[0]}</li>
                              <li>-{singleplant?.Use[1]}</li>
                            </ol>
                          </span>
                        </p>
                        <p>
                          <span>Share on:</span>
                          <span>
                            <a href="#">
                              <i className="fa fa-facebook" />
                            </a>
                            <a href="#">
                              <i className="fa fa-twitter" />
                            </a>
                            <a href="#">
                              <i className="fa fa-pinterest" />
                            </a>
                            <a href="#">
                              <i className="fa fa-google-plus" />
                            </a>
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="product_details_tab clearfix">
                    {/* Tabs */}
                    <ul
                      className="nav nav-tabs"
                      role="tablist"
                      id="product-details-tab"
                    >
                      <li className="nav-item">
                        <a
                          href="#addi-info"
                          className="nav-link"
                          data-toggle="tab"
                          role="tab"
                        >
                          Additional Information
                        </a>
                      </li>
                    </ul>
                    {/* Tab Content */}
                    <div className="tab-content">
                      <div
                        role="tabpanel"
                        className="tab-pane fade show active"
                        id="description"
                      >
                        <div className="description_area"></div>
                      </div>
                      <div
                        role="tabpanel"
                        className="tab-pane fade"
                        id="addi-info"
                      >
                        <div className="additional_info_area">
                          <ul>
                            <li style={{ listStyleType: "disc" }}>
                              Color of blooms :{" "}
                              {singleplant?.["Color of blooms"]}
                            </li>
                            <li style={{ listStyleType: "disc" }}>
                              Available sizes (Pot) :{" "}
                              {singleplant?.["Available sizes (Pot)"]}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Climat:{" "}
                              {singleplant?.["Available sizes (Pot)"]}{" "}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Insects: {singleplant?.Insects}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Bearing: {singleplant?.Bearing}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Light tolered: {singleplant?.["Light tolered"]}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Height at purchase:{" "}
                              {singleplant?.["Height at purchase"].M} &
                              {singleplant?.["Height at purchase"].CM}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Light ideal: {singleplant?.["Light ideal"]}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Appeal:{singleplant?.["Appeal"]}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Width potential :
                              {singleplant?.["Width potential"].M &
                                singleplant?.["Width potential"].CM}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Common name (fr.):{" "}
                              {singleplant?.["Common name (fr.)"]}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Family:{singleplant?.Family}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Origin: {singleplant?.Origin}
                            </li>
                            <li style={{ listStyleType: " disc" }}>
                              Blooming season:{" "}
                              {singleplant?.["Blooming season"]}
                            </li>

                            <li style={{ listStyleType: " disc" }}>
                              URL : {singleplant?.Url}
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div
                        role="tabpanel"
                        className="tab-pane fade"
                        id="reviews"
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        }
        {/* ##### Single Product Details Area End ##### */}
      </div>
    </>
  );
}

export default Product_detail;
