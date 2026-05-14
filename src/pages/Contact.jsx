import React, { useEffect } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import Breadcrumb from "../common/Breadcrumb";

function Contact() {
  return (
    <>
      <Header />
      <ContactContent />
      <Footer />
    </>
  );
}

function ContactContent() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <>
      <div>
        <Breadcrumb
          title={"Contact Us"}
          img={"/img/bg-img/24.jpg"}
          page={"Contact"}
        />
        {/* ##### Contact Area Info Start ##### */}
        <div className="contact-area-info section-padding-0-100">
          <div className="container">
            <div className="row align-items-center justify-content-between">
              {/* Contact Thumbnail */}
              <div className="col-12 col-md-6">
                <div className="contact--thumbnail">
                  <img src="img/bg-img/25.jpg" alt />
                </div>
              </div>
              <div className="col-12 col-md-5">
                {/* Section Heading */}
                <div className="section-heading">
                  <h2>CONTACT US</h2>
                  <p>We are improving our services to serve you better.</p>
                </div>
                {/* Contact Information */}
                <div className="contact-information">
                  <p>
                    <span>Address:</span> 405-407 Vraj Avenue, Above SAM'S
                    Pizza, Nr Commerce Six Road, Navrangpura Ahmedabad, 380009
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
        {/* ##### Contact Area Info End ##### */}
        {/* ##### Contact Area Start ##### */}
        <section className="contact-area">
          <div className="container">
            <div className="row align-items-center justify-content-between">
              <div className="col-12 col-lg-5">
                {/* Section Heading */}
                <div className="section-heading">
                  <h2>GET IN TOUCH</h2>
                  <p>Send us a message, we will call back later</p>
                </div>
                {/* Contact Form Area */}
                <div className="contact-form-area mb-100">
                  <form action="#" method="post">
                    <div className="row">
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label
                            htmlFor="contact-name"
                            className="pt-form-label"
                          >
                            Name
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="contact-name"
                            name="name"
                            placeholder="Your name"
                            autoComplete="name"
                          />
                        </div>
                      </div>
                      <div className="col-12 col-md-6">
                        <div className="form-group">
                          <label
                            htmlFor="contact-email"
                            className="pt-form-label"
                          >
                            Email
                          </label>
                          <input
                            type="email"
                            className="form-control"
                            id="contact-email"
                            name="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                          />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-group">
                          <label
                            htmlFor="contact-subject"
                            className="pt-form-label"
                          >
                            Subject
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            id="contact-subject"
                            name="subject"
                            placeholder="How can we help?"
                          />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-group">
                          <label htmlFor="message" className="pt-form-label">
                            Message
                          </label>
                          <textarea
                            className="form-control"
                            name="message"
                            id="message"
                            cols={30}
                            rows={10}
                            placeholder="Your message"
                            defaultValue={""}
                          />
                        </div>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn alazea-btn mt-15">
                          Send Message
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div className="map-area mb-100 premium-map-embed">
                  <iframe
                    title="Store location map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.6068531410947!2d72.55580477600834!3d23.038203115743347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85ff3a38c353%3A0xdabe316634ef7e5e!2sInfoLabz!5e0!3m2!1sen!2sin!4v1778393581986!5m2!1sen!2sin"
                    width={600}
                    height={450}
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ##### Contact Area End ##### */}
      </div>
    </>
  );
}
export default Contact;
