import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [open, setOpen] = useState();

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("search") ?? "").trim();
    if (!q) return;
    setSearchOpen(false);
    navigate(`/shop?search=${encodeURIComponent(q)}`);
    e.currentTarget.reset();
  }

  return (
    <>
      {/* ##### Header Area Start ##### */}
      <header className="header-area header-area--premium">
        {/* ***** Top Header Area ***** */}
        <div className="top-header-area">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="top-header-content d-flex align-items-center justify-content-between">
                  <div className="top-header-meta">
                    <Link
                      to="#"
                      data-toggle="tooltip"
                      data-placement="bottom"
                      title="infodeercreative@gmail.com"
                    >
                      <i className="fa fa-envelope-o" aria-hidden="true" />{" "}
                      <span>Email:ratadiyapratik0@gmail.com</span>
                    </Link>
                    <Link
                      to="#"
                      data-toggle="tooltip"
                      data-placement="bottom"
                      title="+1 234 122 122"
                    >
                      <i className="fa fa-phone" aria-hidden="true" />{" "}
                      <span>Call Us: 92655 94448</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="alazea-main-menu">
          <div className="classy-nav-container breakpoint-off">
            <div className="container">
              <nav
                className="classy-navbar justify-content-between"
                id="alazeaNav"
              >
                <Link to="/" className="nav-brand">
                  <img src="/img/core-img/logo.png" alt="" />
                </Link>
                <div className="classy-navbar-toggler">
                  <span className="navbarToggler">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
                <div className="classy-menu">
                  <div className="classycloseIcon">
                    <div className="cross-wrap">
                      <span className="top" />
                      <span className="bottom" />
                    </div>
                  </div>
                  <div className="classynav ">
                    <ul className={open ? "show-menu" : ""}>
                      {" "}
                      <li>
                        <Link to="/">Home</Link>
                      </li>
                      <li>
                        <Link to="/about">About</Link>
                      </li>
                      <li>
                        <Link to="/shop">Shop</Link>
                      </li>
                      <li>
                        <Link to="/contact">Contact</Link>
                      </li>
                    </ul>
                    <button className="menu-btn" onClick={() => setOpen(!open)}>
                      <span className="fa fa-bars"></span>
                    </button>
                  </div>
                </div>
              </nav>
              <div className={`search-form${searchOpen ? " active" : ""}`}>
                <form onSubmit={handleSearchSubmit}>
                  <input
                    type="search"
                    name="search"
                    id="header-search"
                    placeholder="Type keywords & press enter..."
                    autoComplete="off"
                  />
                  <button type="submit" className="d-none" aria-hidden="true" />
                </form>
                <button
                  type="button"
                  className="closeIcon border-0 bg-transparent"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                >
                  <i className="fa fa-times" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* ##### Header Area End ##### */}
    </>
  );
}

export default Header;
