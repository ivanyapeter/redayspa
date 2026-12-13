/* eslint-disable @next/next/no-sync-scripts */
import { Formik, ErrorMessage } from "formik";
import { useState, useRef } from "react";
import * as Yup from "yup";
import emailjs from "emailjs-com";
import Link from "next/link";
import clsx from "clsx";
import Script from "next/script";
import Footer from "../components/Footer";
import SEOHead from "../components/SEOHead";

export default function Home() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  {
    /*
  const [loading, setLoading] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const formikRef = useRef(null);
  
  const contactUsSchema = Yup.object().shape({
    customer_firstName: Yup.string().required("Firstname is required!"),
    customer_lastName: Yup.string().required("Lastname is required!"),
    customer_message: Yup.string().required("Message is required!"),
    customer_email: Yup.string()
      .email("Invalid email")
      .required("Email is required!"),
    customer_subject: Yup.string().required("Subject is required!"),
  });

  const handleSubmitContactUs = async (data) => {
    try {
      console.log(data, "templateParams");
      const response = await emailjs.send(
        "service_4ruek8a",
        "template_geb5qtm",
        data,
        "user_jqilAXqo3WGAJA44b2E2h"
      );
      if (response.status === 200) {
        setShowContact(false);
        formikRef.current?.resetForm();
        alert("Message sent successfully");
      }
      console.log(response, "response");
    } catch (error) {
      alert(error);
    }
  };
  */
  }
  return (
    <>
      <SEOHead
        title="Re Massage Studio - Rejuvenation in Tranquility"
        description="Experience authentic Balinese spa treatments in Seminyak, Bali. Re Massage Studio offers traditional and contemporary treatments for ultimate relaxation and rejuvenation."
        keywords="spa bali, massage seminyak, balinese massage, spa treatment bali, massage studio, relaxation bali, wellness spa, traditional massage, spa seminyak"
        ogTitle="Re Massage Studio - Authentic Balinese Spa in Seminyak"
        ogDescription="Discover authentic Balinese spa treatments in the heart of Seminyak. Experience traditional and contemporary treatments for ultimate relaxation and rejuvenation."
        ogImage="https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/back-massage_zaazym.jpg"
        ogUrl="https://remassagestudio.com"
        canonicalUrl="https://remassagestudio.com"
        structuredDataType="LocalBusiness"
      />
      <body>
        <header className="nav-fix">
          <div className="container">
            <ul className="top-nav">
              <li>
                <a href="#about" className="item-main-nav">
                  ABOUT
                </a>
              </li>
              <li>
                <a href="#treatment" className="item-main-nav">
                  TREATMENT
                </a>
              </li>
              <li className="logo-placement">
                <a>
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-cream_o8xrc1.svg"
                    className="img-fluid logo"
                  />
                </a>
              </li>
              <li>
                <a href="#contact" className="item-main-nav">
                  CONTACT US
                </a>
              </li>
              <li>
                <Link href="/faq">
                  <a className="item-nav-last">FAQ</a>
                </Link>
              </li>
            </ul>
          </div>
        </header>

        <section
          id="top"
          className="main-hero"
          data-aos="fade-up"
          style={{
            backgroundImage:
              "url(https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/back-massage_zaazym.jpg)",
          }}
        >
          <div className="container">
            <div className="main-nav">
              <a href="#about" className="item-main-nav">
                ABOUT
              </a>
              <a href="#treatment" className="item-main-nav">
                TREATMENT
              </a>
              <Link href="/">
                <a className="main-nav__logo">
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-green_rfi8ls.svg"
                    className="img-fluid logo"
                  />
                </a>
              </Link>
              <a href="#contact" className="item-main-nav">
                CONTACT US
              </a>
              <Link href="/faq">
                <a className="item-nav-last">FAQ</a>
              </Link>
            </div>

            <div className="hero-desc">
              <h1 className="title-hero mb24">Rejuvenation in Tranquility</h1>
              <div className="re-desc mb24">
                LOCALLY SOURCED - CRAFTED FOR YOU
              </div>
              <Link href="treatment-menu">
                <a className="btn btn-white mx-2">SEE TREATMENT MENU</a>
              </Link>
            </div>
          </div>
        </section>

        <section id="about" className="about-section" data-aos="fade-up">
          <div className="container">
            <div className="row align-items-center justify-content-between">
              <div className="col-xl-8 col-sm-8 col-md-8">
                <h2 className="about-title mb30">
                  Located in Seminyak, Re Massage Studio is established to
                  nurture comfort in the middle of our hectic lives.
                </h2>
                <p>
                  Re Massage Studio is a calm space created for you to pause.
                </p>
                <p>
                  Step away from the busy streets, the traffic, and the noise,
                  and allow yourself a moment to simply breathe. Our studio is
                  designed to offer a peaceful, unhurried atmosphere where you
                  can truly relax and reset.
                </p>
                <p>
                  Every treatment is thoughtfully tailored to your needs. We
                  take a personalized approach, understanding that each body is
                  different and requires different attention. Whether you seek
                  deep muscle relief or gentle relaxation, our goal is to ensure
                  you leave feeling lighter, restored, and well cared for.
                </p>
                <p>
                  We look forward to welcoming you and creating a comfortable
                  space where you can fully unwind.
                </p>
              </div>
              <div className="col-xl-2 col-sm-4 col-md-3">
                <div className="mb50">
                  <div className="sm-heading">PHONE</div>
                  <a
                    href="tel:+6282266698020"
                    target="_blank"
                    className="link-telephone"
                    rel="noreferrer"
                  >
                    {" "}
                    +62 822 6669 8020
                    {/* +62 812 3737 5791 */}
                  </a>
                </div>
                <div className="mb50">
                  <div className="sm-heading">LOCATION</div>
                  <p>Jalan Petitenget 88D at Seminyak Kuta, Bali</p>
                </div>
                <div className="mb10">
                  <div className="sm-heading">HOURS</div>
                  <p>
                    <strong>10am - 10pm</strong>
                  </p>
                  {/*
                  <p>
                    Home Pampering
                    <br />
                    <strong>Last booking 7pm</strong>
                  </p>
                  */}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="main-slider"
          className="swiper-container"
          data-aos="fade-up"
        >
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div
                className="slider-item"
                style={{
                  backgroundImage:
                    "url(https://res.cloudinary.com/dsq21hpwn/image/upload/v1672385242/Re%20Day%20Spa/slider-3_w0ybke.jpg)",
                }}
              >
                <div className="inner-slider-item">
                  <h3 className="ttl-journey">Journey</h3>
                  <p>
                    The relaxation journey has been specifically designed with
                    you in mind, and to provide you with the best experience, we
                    recommend you book your session in advance. We also suggest
                    that you arrive at least 15 minutes before the scheduled
                    session to enjoy the treatments as carefree as possible
                  </p>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="slider-item">
                <div className="inner-slider-item">
                  <p>
                    The therapist will take you to the treatment room and that
                    is the time for you to step into cocoon of well-being and
                    experience the world of Balinese charm. Most treatments will
                    start with a lime and Himalayan salt refreshing foot ritual
                    and end with a complimentary hot ginger tea.
                  </p>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="slider-item">
                <div className="inner-slider-item">
                  <p>
                    A complementary drink and a scented cold towel will welcome
                    you upon your arrival. Re Massage Studio ensure the quality
                    for each individual with a consultation prior to your
                    treatment that will help us to craft the treatment to your
                    needs and guide you towards the luxury experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
          <div className="swiper-pagination"></div>
        </section>

        <section id="treatment" className="treatment-section">
          <div className="container" data-aos="fade-up">
            <div className="inner-ts">
              <div className="row">
                <div className="col-lg-8 offset-lg-2">
                  <div className="sm-heading">LET US INDULGE YOU</div>
                  <p className="mb50">
                    For every service is crafted to your needs.
                  </p>
                  <h3 className="ttl-treatment mb30">TREATMENTS</h3>
                  <p className="mb30">
                    At Re Massage Studio, enjoy a wide range of treatment
                    selections from head to toe! Soothing body massages,
                    luxurious hair nourishment, tailored facial massages for
                    each skin type, or nail care. Unwind, rejuvenate, and pamper
                    yourself with us.
                  </p>
                  <Link href="treatment-menu">
                    <a className="btn btn-green mb50">SEE TREATMENT MENU</a>
                  </Link>
                  {/*
                  <div className="row mb40">
                    <div className="col-sm-6">
                      <Link href="home-treatment">
                        <a className="btn btn-dark">View home pampering menu</a>
                      </Link>
                    </div>
                    <div className="col-sm-6">
                      <Link href="treatment-menu">
                        <a className="btn btn-dark">View in-spa TREATMENT</a>
                      </Link>
                    </div>
                  </div>
                  */}
                </div>
              </div>

              <div className="row">
                <div className="col-sm-4">
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/smiling_iwffp5.jpg"
                    className="img-fluid img-square mb30"
                  />
                </div>
                <div className="col-sm-4">
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/feet-wash_bchl3v.jpg"
                    className="img-fluid img-square mb30"
                  />
                </div>
                <div className="col-sm-4">
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1771991780/Re%20Day%20Spa%20Website/woman-delivering-tea_vhlgzr.jpg"
                    className="img-fluid img-square mb30"
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-lg-8 offset-lg-2">
                  <p className="mb30">
                    <strong>Rooted in tradition, delivered with heart.</strong>
                  </p>
                  <p>
                    Our treatments combine professional spa techniques with the
                    warmth of genuine Balinese hospitality. We focus on quality
                    and comfort — using carefully selected local products made
                    in Bali, chosen for their effectiveness, freshness, and
                    natural benefits. We believe good results come from good
                    ingredients and skilled hands.
                  </p>
                  <p>
                    As a proudly locally owned spa, all of our treatments are
                    delivered by experienced Balinese therapists who are
                    professionally trained and dedicated to providing attentive,
                    heartfelt service.
                  </p>
                  <p>
                    For us, hospitality is not a concept — it is simply who we
                    are.
                  </p>
                  <p>
                    No exaggeration. No unnecessary frills.
                    <br />
                    Just honest treatments, delivered with care.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container" data-aos="fade-up">
            <div className="inner-ts">
              <div className="sm-heading">BOOK A PAMPERING TIME</div>
              <p className="mb50">
                <a
                  href="tel:+6282266698020"
                  className="link-telephone"
                  target="_blank"
                  rel="noreferrer"
                >
                  Call
                </a>{" "}
                or{" "}
                <a
                  href="https://wa.me/+6282266698020?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20spa%20treatment%20you%20offer."
                  target="_blank"
                  className="link-telephone"
                  rel="noreferrer"
                >
                  WhatsApp us on +62 822 6669 8020
                </a>{" "}
                or book online by filling the form.
              </p>

              {/* BOOKING ONLINE BUTTON */}

              <div>
                <a
                  href="https://widget.zenwel.com/234592772/re-day-spa?lang=en&lid=2879"
                  className="btn btn-green mb40"
                  target="_blank"
                  rel="noreferrer"
                >
                  Book Online
                </a>
              </div>

              {/*
              <div className="ttl-contact mb30">CONTACT US</div>
              <button
                className="btn btn-green open-form mb40"
                type="button"
                onClick={() => {
                  setShowContact(!showContact);
                }}
              >
                Open Form
              </button>
              */}

              <div className="map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.158782991845!2d115.15319791478414!3d-8.676445993765888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd247132e6a30f7%3A0x51dfa61729bee047!2sRe%20Day%20Spa!5e0!3m2!1sen!2sid!4v1637738875940!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        <Footer />

        <div className="button-toggle">
          <button
            className="btn btn-toggle"
            onClick={() => setShowMobileMenu(true)}
          >
            <img src="img/toggle.svg" className="img-fluid" />
          </button>
        </div>

        <div className={clsx("mobile-menu", showMobileMenu && "show")}>
          <div className="mm-header">
            <Link href="/">
              <a>
                <img
                  src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-cream_o8xrc1.svg"
                  className="logo-menu"
                />
              </a>
            </Link>
            <div className="btn-close-menu">
              <button
                className="btn btn-for-close"
                onClick={() => setShowMobileMenu(false)}
              >
                <img src="img/close.svg" className="img-fluid" />
              </button>
            </div>
          </div>
          <div className="mm-content">
            <ul className="list-menu-mobile">
              <li onClick={() => setShowMobileMenu(false)}>
                <a href="#top" className="link-menu-mobile">
                  HOME
                </a>
              </li>
              <li onClick={() => setShowMobileMenu(false)}>
                <a href="#about" className="link-menu-mobile">
                  ABOUT
                </a>
              </li>
              <li onClick={() => setShowMobileMenu(false)}>
                <a href="#treatment" className="link-menu-mobile">
                  TREATMENT
                </a>
              </li>
              <li onClick={() => setShowMobileMenu(false)}>
                <a href="#contact" className="link-menu-mobile">
                  CONTACT US
                </a>
              </li>
              <li>
                <Link href="/faq">
                  <a className="link-menu-mobile-last">FAQ</a>
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-center">
            <a
              href="https://widget.zenwel.com/234592772/re-day-spa?lang=en&lid=2879"
              className="btn btn-darkgreen"
              target="_blank"
              rel="noreferrer"
            >
              Book Online
            </a>
          </div>
          <div className="mm-footer">
            <p className="mb30">
              {" "}
              <a href="tel:+6282266698020" className="link-footer">
                +62 822 6669 8020
              </a>
              <a href="mailto:care@remassagestudio.com" className="link-footer">
                CARE@REMASSAGESTUDIO.COM
              </a>
            </p>
            <ul className="social">
              <li>
                <a
                  href="https://www.facebook.com/pages/Re-Day-Spa/821996157852429"
                  target="_blank"
                  className="social-link"
                  rel="noreferrer"
                >
                  <img src="img/ico-facebook.svg" className="img-fluid" />
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/ReDaySpa"
                  className="social-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="img/ico-twitter.svg" className="img-fluid" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/remassagestudio/"
                  className="social-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="img/ico-instagram.svg" className="img-fluid" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/*
        <div className={clsx("overlay", showContact && "overlayshow")}></div>
        <div className={clsx("popup-wrapper", showContact && "showing")}>
          <div className="popup-card">
            <div className="d-flex align-items-center justify-content-between mb30">
              <div className="header-popup">Contact Us</div>
              <button
                className="btn btn-close"
                onClick={() => {
                  setShowContact(!showContact);
                }}
              ></button>
            </div>
            <Formik
              innerRef={formikRef}
              onSubmit={handleSubmitContactUs}
              validationSchema={contactUsSchema}
              initialValues={{
                customer_firstName: "",
                customer_lastName: "",
                customer_message: "",
                customer_email: "",
                customer_subject: "",
              }}
            >
              {({ values, handleChange, handleSubmit, isValid }) => (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="label-form">Name *</label>
                    <span className="ft-sm mb15">Hi! What is your name?</span>
                    <div className="row">
                      <div className="col-sm-6">
                        <input
                          type="text"
                          className="form-control"
                          name="customer_firstName"
                          value={values.customer_firstName}
                          onChange={handleChange}
                        />
                        <small>First Name</small>
                        <ErrorMessage
                          name="customer_firstName"
                          render={(errorMessage) => <p className="text-error">{errorMessage}</p>}
                        />
                      </div>
                      <div className="col-sm-6">
                        <input
                          type="text"
                          className="form-control"
                          name="customer_lastName"
                          value={values.customer_lastName}
                          onChange={handleChange}
                        />
                        <small>Last Name</small>
                        <ErrorMessage
                          name="customer_lastName"
                          render={(errorMessage) => <p className="text-error">{errorMessage}</p>}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="label-form">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your email address"
                      name="customer_email"
                      value={values.customer_email}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="customer_email"
                      render={(errorMessage) => <p className="text-error">{errorMessage}</p>}
                    />
                  </div>
                  <div className="form-group">
                    <label className="label-form">Subject *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your subject"
                      name="customer_subject"
                      value={values.customer_subject}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="customer_message"
                      render={(errorMessage) => <p className="text-error">{errorMessage}</p>}
                    />
                  </div>
                  <div className="form-group">
                    <label className="label-form">Message *</label>
                    <textarea
                      className="form-control"
                      rows="6"
                      name="customer_message"
                      value={values.customer_message}
                      onChange={handleChange}
                      placeholder="How can we help? Please leave a time and date for reserved?"
                    ></textarea>
                    <ErrorMessage
                      name="customer_message"
                      render={(errorMessage) => <p className="text-error">{errorMessage}</p>}
                    />
                  </div>
                  <div className="d-flex justify-content-center">
                    {loading ? (
                      "Submitting..."
                    ) : (
                      <input type="submit" className="btn btn-green" value="SUBMIT" disabled={!isValid} />
                    )}
                  </div>
                </form>
              )}
            </Formik>
          </div>
        </div>
        */}

        <script src="js/vendor/jquery-3.5.1.min.js"></script>
        <script src="js/vendor/bootstrap.bundle.min.js"></script>
        <script src="js/vendor/modernizr-3.11.2.min.js"></script>
        <script src="js/vendor/aos.js"></script>
        <script src="js/vendor/swiper.min.js"></script>
        <script src="js/plugins.js"></script>
        <script src="js/main.js"></script>
      </body>
    </>
  );
}
