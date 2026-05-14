import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import axios from "axios";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  normalizePlantList,
  rapidApiHeaders,
  searchPlants,
} from "../api/plantsApi";
import Breadcrumb from "../common/Breadcrumb";

function Shop() {
  return (
    <>
      <Header />
      <ShopContent />
      <Footer />
    </>
  );
}

function ShopContent() {
  let [allplants, setAllplants] = useState([]);
  let [category, setCategory] = useState([]);
  let [loading, setLoading] = useState(true);
  let { CategoryId } = useParams();
  let [searchParams] = useSearchParams();
  let searchQuery = (searchParams.get("search") ?? "").trim();

  useEffect(() => {
    let cancelled = false;

    async function loadPlants() {
      setLoading(true);
      try {
        if (searchQuery) {
          let list = await searchPlants(searchQuery);
          if (!cancelled) setAllplants(list);
        } else {
          let options = CategoryId
            ? {
                method: "GET",
                url: `https://house-plants2.p.rapidapi.com/category/${CategoryId}`,
                headers: rapidApiHeaders,
              }
            : {
                method: "GET",
                url: `https://house-plants2.p.rapidapi.com/all-lite`,
                headers: rapidApiHeaders,
              };
          let response = await axios.request(options);
          if (!cancelled) setAllplants(normalizePlantList(response.data));
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) setAllplants([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPlants();
    return () => {
      cancelled = true;
    };
  }, [CategoryId, searchQuery]);

  async function Category() {
    let options = {
      method: "GET",
      url: `https://house-plants2.p.rapidapi.com/categories`,
      headers: rapidApiHeaders,
    };

    try {
      let response = await axios.request(options);
      setCategory(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    Category();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      <Breadcrumb title={"Shop"} img={"/img/bg-img/24.jpg"} page={"Shop"} />
      <section className="shop-page section-padding-0-100">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="shop-sorting-data d-flex flex-wrap align-items-center justify-content-between"></div>
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-md-4 col-lg-3">
              <div className="shop-sidebar-area">
                <div className="shop-widget catagory mb-50">
                  <h4 className="widget-title">Categories</h4>
                  <div className="widget-desc">
                    {category.map((value, key) => {
                      return (
                        <Link key={key} to={`/shop/${value.Category}`}>
                          <div className="custom-control custom-checkbox d-flex align-items-center mb-2">
                            <input
                              type="checkbox"
                              className="custom-control-input"
                              id={`cat-${key}`}
                            />
                            <label
                              className="custom-control-label"
                              htmlFor={`cat-${key}`}
                            >
                              {value.Category}
                            </label>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-8 col-lg-9">
              <div className="shop-products-area">
                {searchQuery ? (
                  <div className="col-12 mb-3 premium-results-banner">
                    <p className="mb-1">
                      Search results for  "{searchQuery}"  
                    </p>
                    <Link to="/shop">Clear search</Link>
                  </div>
                ) : null}
                <div className="row">
                  {loading ? (
                    <p className="premium-loading-text col-12">
                      Loading plants…
                    </p>
                  ) : allplants.length > 0 ? (
                    allplants.map((value, key) => {
                      return (
                        <div
                          key={value.id ?? key}
                          className="col-12 col-sm-6 col-lg-3"
                        >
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
                    <p className="premium-empty-text col-12">
                      No plants found.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Shop;
