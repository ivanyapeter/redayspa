/* eslint-disable @next/next/no-sync-scripts */
import clsx from "clsx";
import { useState } from "react";
import Footer from "../components/Footer";
import SEOHead from "../components/SEOHead";
import Link from "next/link";

export default function Home() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <>
      <SEOHead
        title="Treatment Menu - Re Massage Studio - Rejuvenation in Tranquility"
        description="Explore our comprehensive spa treatment menu featuring traditional Balinese massages, facials, body scrubs, and more. Book your rejuvenating experience at Re Massage Studio in Seminyak."
        keywords="spa treatments bali, massage menu, balinese massage, facial treatment, body scrub, spa packages, wellness treatments, massage seminyak, spa services bali"
        ogTitle="Spa Treatment Menu - Re Massage Studio Bali"
        ogDescription="Discover our range of authentic Balinese spa treatments. From traditional massages to luxurious facials and body scrubs, find your perfect wellness experience."
        ogImage="https://res.cloudinary.com/dsq21hpwn/image/upload/v1672385242/Re%20Day%20Spa/inner-hero_fpwat5.jpg"
        ogUrl="https://remassagestudio.com/treatment-menu"
        canonicalUrl="https://remassagestudio.com/treatment-menu"
        structuredDataType="LocalBusiness"
      />
      <body>
        <section
          id="top"
          className="inner-hero"
          style={{
            backgroundImage:
              "url(https://res.cloudinary.com/dsq21hpwn/image/upload/v1672385242/Re%20Day%20Spa/inner-hero_fpwat5.jpg)",
          }}
        >
          <div className="container">
            <div className="main-nav">
              <Link href="/#about">
                <a className="item-main-nav">ABOUT</a>
              </Link>

              <Link href="/treatment-menu">
                <a className="item-main-nav">TREATMENT</a>
              </Link>
              <Link href="/">
                <a className="main-nav__logo">
                  <img
                    src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-cream_o8xrc1.svg"
                    className="img-fluid logo"
                    alt="Re Massage Studio logo"
                  />
                </a>
              </Link>
              <Link href="/#contact">
                <a className="item-main-nav">CONTACT US</a>
              </Link>
              <Link href="/faq">
                <a className="item-nav-last">FAQ</a>
              </Link>
            </div>

            <div className="hero-desc">
              <h1 className="title-hero mb24">Treatment Menu</h1>
            </div>
          </div>
        </section>

        <section className="treatment-menu">
          <div className="container">
            <div className="row">
              <div className="col-lg-8 col-sm-12 mx-auto">
                <p className="sm-heading text-center">TREATMENT CATEGORY</p>
                <ul
                  className="nav nav-lg nav-icon-lg flex-nowrap overflow-auto"
                  id="pills-tab"
                >
                  <li className="nav-item">
                    <button
                      className="nav-link active"
                      id="pills-massage-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-massage"
                    >
                      <img src="img/massage.svg" />
                      <span className="treatment-category-text">
                        BODY
                        <br />
                        MASSAGE
                      </span>
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className="nav-link"
                      id="pills-facial-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-facial"
                    >
                      <img src="img/facial.svg" />
                      <span className="treatment-category-text">
                        FACIAL
                        <br />
                        MASSAGE
                      </span>
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className="nav-link"
                      id="pills-hair-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-hair"
                    >
                      <img src="img/hair.svg" />
                      <span className="treatment-category-text">HAIR</span>
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className="nav-link"
                      id="pills-scrub-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-scrub"
                    >
                      <img src="img/scrub.svg" />
                      <span className="treatment-category-text">
                        SCRUB &
                        <br />
                        MASK
                      </span>
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className="nav-link"
                      id="pills-hand-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-hand"
                    >
                      <img src="img/nail.svg" />
                      <span className="treatment-category-text">
                        HAND &
                        <br />
                        FOOT
                      </span>
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className="nav-link"
                      id="pills-ritual-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-ritual"
                    >
                      <img src="img/ritual.svg" />
                      <span className="treatment-category-text">RITUAL</span>
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className="nav-link"
                      id="pills-kiddie-tab"
                      data-bs-toggle="pill"
                      data-bs-target="#pills-kiddie"
                    >
                      <img src="img/kiddie.svg" />
                      <span className="treatment-category-text">KIDDIE</span>
                    </button>
                  </li>
                </ul>

                <p className="dark-green mb-5 text-center nav-info">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    className="bi bi-arrow-left"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="#248072"
                      d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"
                    ></path>
                  </svg>
                  <span className="mx-2 mx-md-4">
                    Swipe left and right to see all category
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    className="bi bi-arrow-right"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="#248072"
                      d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                    ></path>
                  </svg>
                </p>
              </div>

              <div className="col-lg-12">
                <div className="tab-content" id="pills-tabContent">
                  <div className="tab-pane fade show active" id="pills-massage">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          REWELLNESS MASSAGE
                        </h2>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">BALINESE MASSAGE</p>
                        <p>
                          Our take on traditional Balinese techniques applies
                          combination of acupressure, kneading and invigorating
                          hand movements using our unique blended oil to
                          stimulate blood circulation, increase flexibility and
                          ultimately relax your entire body.
                        </p>
                        <p className="font-medium green">
                          60 / 90 / 120 min
                          <br />
                          330 / 470 / 600 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">RĒ SIGNATURE MASSAGE</p>
                        <p>
                          Designed to quiet the mind and relax the body, this
                          gentle massage utilizes warm, aromatic oil and flowing
                          strokes to promote deep relaxation. A warm beads
                          compress and eye steam mask helps guide the body into
                          a state of calm, ideal for better sleep.
                        </p>
                        <p className="ft-12 lh-base">
                          <strong>Massage oil options:</strong>
                          <br />
                          Energize / Detox / Wellbeing / Tranquility
                        </p>
                        <p className="font-medium green">
                          90 / 120 min
                          <br />
                          530 / 680 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">DEEP TISSUE RUBDOWN</p>
                        <p>
                          A massage session is designed to restore the deep
                          muscle layers and connective tissue to release
                          tension, reduce stress and re-align the body as a
                          whole. Gentle stretching also be incorporated into the
                          massage to help loosen tight muscles and improve
                          flexibility.
                        </p>
                        <p className="font-medium green">
                          60 / 90 / 120 min
                          <br />
                          370 / 530 / 680 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">DRY MASSAGE</p>
                        <p>
                          Oil-free massage with finger pressure technique to
                          massage the body at specific points to focus on the
                          meridian lines or nerve flow from head to toe.
                        </p>
                        <p className="font-medium green">
                          60 / 90 min
                          <br />
                          370 / 530 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">GENTLE MATERNITY MASSAGE</p>
                        <p>
                          A gentle side-lying massage for moms-to-be after the
                          first trimester, easing swelling, nausea, and muscle
                          tension with pregnancy-safe aromatic oils.
                        </p>
                        <p className="font-medium green">
                          60 / 90 min
                          <br />
                          350 / 500 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">WARM STONE MASSAGE</p>
                        <p>
                          Warm volcanic stone from Mt. Batur in Kitamani, placed
                          at body relaxation points. This accompanied by gentle
                          to firm massage using the stones to reach deeper
                          muscle layers. Experience relieve of stress, eases
                          muscle tension and increase in blood circulation.
                        </p>
                        <p className="font-medium green">
                          90 / 120 min
                          <br />
                          570 / 720 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">FOUR HANDS MASSAGE</p>
                        <p>
                          A perfectly choreographed Balinese massage technique
                          performed by two therapists at the same time, and in
                          perfect harmony creating a unique and unforgettable
                          massage therapy for you.
                        </p>
                        <p className="font-medium green">
                          90 / 120 min
                          <br />
                          800 / 990 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">LOMI LOMI MASSAGE</p>
                        <p>
                          A flowing, rhythmic massage like a wave, using long,
                          continuous strokes to release deep-seated tension and
                          encourage full-body relaxation.
                        </p>
                        <p className="font-medium green">
                          90 / 120 min
                          <br />
                          600 / 720 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">FEET WARMTH THERAPY</p>
                        <p>
                          A revitalizing combination of our signature foot
                          massage & soothing warm stones. Enhances circulation,
                          and relieves soreness. So good!
                        </p>
                        <p className="font-medium green">
                          60 / 90 min
                          <br />
                          330 / 470 IDR
                        </p>
                      </div>
                      <div className="col-sm-8 mb30 p20 mt-0 r-5 mx-auto text-center bg-main">
                        <p className="sm-heading text-white">
                          CUSTOMIZE YOUR OWN MASSAGE
                        </p>

                        <p>
                          Choose any combination of our sofa massages — Tech
                          Neck Relief, Happy Feet Massage, or Intuitive Head
                          Massage — and create your perfect session.
                        </p>

                        <p className="font-bold text-white">TECH NECK RELIEF</p>
                        <p>
                          Relieves stiffness in the neck and shoulders caused by
                          long flights or hours at the computer, this targeted
                          massage also includes a soothing hand massage to
                          release built-up tension and restore comfort.
                        </p>
                        <p className="font-bold text-white">
                          HAPPY FEET MASSAGE
                        </p>
                        <p>
                          Ease foot fatigue with a combination of soothing
                          strokes and reflexology, which enhances circulation
                          and restores comfort from calf to toe.
                        </p>
                        <p className="font-bold text-white">
                          INTUITIVE HEAD PAMPER
                        </p>
                        <p>
                          A soothing dry head massage targeting vital energy
                          points to ease tension and boost circulation. Perfect
                          for relieving headaches and hangovers.
                        </p>
                        <p className="font-medium text-white">
                          30 min / 170 IDR **single treatment only, cannot be
                          split
                          <br />
                          60 min / 300 IDR
                          <br />
                          90 min / 430 IDR
                        </p>
                      </div>
                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of 15% Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="tab-pane fade" id="pills-facial">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          REJUVENATE FACIAL
                        </h2>
                      </div>
                      <div className="col-md-7 mb30 mt-0 mx-auto text-center">
                        <p>
                          We use European facial massage techniques — a{" "}
                          {`“workout for the face“`} that gently activates
                          deeper muscles, supports lymphatic flow, and helps
                          lift, tone, and sculpt for a naturally refreshed and
                          defined appearance.
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">
                          RĒ SIGNATURE SCULPTING FACIAL
                        </p>
                        <p>
                          A customized facial designed to tone, sculpt, and lift
                          using focused facial massage techniques that support
                          firmer, more defined skin. Combined with targeted
                          skincare tailored to your skin{`'`}s needs, this
                          treatment helps restore radiance, improve elasticity,
                          and leave the complexion refreshed and visibly
                          revitalized.
                        </p>
                        <p className="ft-12 lh-base">
                          <strong>Based on your skin type:</strong>
                          <br />
                          Rehydrating: Quench dry, thirsty skin
                          <br />
                          Recalming: Calm and nurture sensitive skin
                          <br />
                          Regenerating: Brighten dull skin and reduce sunspots
                        </p>
                        <p className="font-medium green">
                          60 min
                          <br />
                          650 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">AGE REVERSAL FACIAL</p>
                        <p>
                          A comprehensive anti-aging facial massage technique
                          treating the décolleté, neck, and face, combined with
                          photo dynamic light therapy to support firmer, more
                          youthful skin.
                        </p>

                        <p className="font-medium green">
                          90 min
                          <br />
                          950 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">SUN S.O.S FACIAL</p>
                        <p>
                          Soothe sun-kissed face with this cooling facial. With
                          real Aloe Vera and ice globe rollers, calm redness,
                          restores hydration, & relieves UV-induced heat
                          discomfort.
                        </p>
                        <p className="font-medium green">
                          30 min
                          <br />
                          400 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">
                          GUASHA & ACCUPRESSURE FACIAL
                        </p>
                        <p>
                          A holistic facial using traditional gua sha and
                          acupressure techniques to tone the face. This
                          treatment promotes circulation, relieves tension,
                          enhances lymphatic drainage, and restores a natural
                          glow, leaving your skin refreshed, firm, and radiant.
                        </p>
                        <p className="font-medium green">
                          45 min
                          <br />
                          500 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">EYE CONTOUR & LIFT FACIAL</p>
                        <p>
                          Targeted eye-area massage to lift and firm sagging
                          skin and soften fine lines. Include application of
                          collagen gold eye mask to refresh tired eyes and help
                          minimize eye bags.
                        </p>
                        <p className="font-medium green">
                          60 min
                          <br />
                          550 IDR
                        </p>
                      </div>
                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of 15% Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="tab-pane fade" id="pills-hair">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          REPLENISH HAIR TREATMENT
                        </h2>
                      </div>
                      <div className="col-md-7 mb30 mt-0 mx-auto text-center">
                        <p>
                          Hair and scalp treatments using trusted Indonesian
                          hair care brands, designed to address specific hair
                          concerns. These treatments gentle and nourshing for
                          hair affected by sun, salt, hard water and styling
                          products. Treatment time may slightly vary based on
                          hair length and thickness. Hair wash & drying is
                          provided and{" "}
                          <strong>doesn{`'`}t include blow dry styling</strong>
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">SCALP PURITY RITUAL</p>
                        <p>
                          Treat your scalp and hair to the ultimate refresh with
                          the perfect mix of cooling and warming sensations. A
                          purifying scrub cleanses away buildup, followed by a
                          cooling hair mask wrapped in a warm towel. While it
                          works its magic, enjoy a soothing hand, neck, and
                          shoulder massage with warm stones. Finish with a rinse
                          and quick-dry, leaving you refreshed and rejuvenated!
                        </p>
                        <p className="font-medium green">
                          90 min
                          <br />
                          650 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">HERITAGE HAIR CARE</p>
                        <p>
                          This famous traditional treatment includes hair
                          shampooing, scalp massage with intensive hair
                          treatment cream, and nourishing hair tonic. It also
                          comes with a deeply relaxing hand, neck, and shoulder
                          massage.
                        </p>
                        <p className="ft-12 lh-base">
                          <strong>Cream options:</strong>
                          <br />
                          Dark Chocolate: deep moisturizing / dry hair
                          <br />
                          Strawberry Yogurt: shine boosting / dull hair
                          <br />
                          Mint Sorbet: itchy scalp / dandruff
                          <br />
                          Green Tea Butter: intensive repair / damaged hair
                          <br />
                          Vanilla Milk: nourishing / frizzy hair
                        </p>
                        <p className="font-medium green">
                          60 min
                          <br />
                          480 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">Keratin Hair Renewal</p>
                        <p>
                          Keratin, a natural protein in hair, provides strength
                          and smoothness. This transformative mask restores lost
                          keratin, sealing the cuticle to smooth frizz, enhance
                          elasticity, and add resilience. Quench your hair{`'`}s
                          thirst while keeping it light, voluminous, and full of
                          body all day.
                        </p>
                        <p className="font-medium green">
                          60 min
                          <br />
                          480 IDR
                        </p>
                      </div>
                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of 15% Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="tab-pane fade" id="pills-scrub">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          REVIVE BODY SCRUB & MASK
                        </h2>
                      </div>
                      <div className="col-md-7 mb30 mt-0 mx-auto text-center">
                        <p>
                          Our body scrubs gently exfoliate, nourish, and refresh
                          the skin. Please note that scrub treatments{" "}
                          <strong>do not include massage</strong>. After each
                          body scrub, the treatment is completed with a cooling
                          yogurt mask to help seal in moisture and leave the
                          skin soft and hydrated. Each session concludes with a
                          shower, which is included within the treatment
                          duration.
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">SCRUB</p>
                        <p className="font-bold green">BALI COFFEE BODY</p>
                        <p>
                          Made from coffee beans grown at Kintamani, Bali, our
                          coffee scrub is a great way to scrub away dead skin to
                          reveal the new, healthy skin underneath. Also, this
                          will reduce the visibility of cellulites and will
                          leave you with smooth, glowing skin.
                        </p>
                        <p className="font-bold green">LULUR</p>
                        <p>
                          Inspired by ancient Indonesian royalty tradition. Made
                          from a blend of finely ground Balinese native herbs
                          and spices such as turmeric, sandalwood, and rice
                          powder. Besides being useful for exfoliating, lulur is
                          also good for evening out skin tone and contains high
                          antioxidants. Enjoy its exotic aroma while having its
                          benefits.
                        </p>
                        <p className="font-bold green">
                          COCO & VANILLA BODY SCRUB
                        </p>
                        <p>
                          This exfoliating, contouring and nourishing body scrub
                          will awaken your senses with its sweet vanilla and
                          coconut aromas. Specifically formulated to leave your
                          skin feeling hydrated, soft, and silky.
                        </p>
                        <p className="font-medium green">
                          45 min
                          <br />
                          400 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">ALOE VERA BODY MASK</p>
                        <p>
                          {`it's`} no secret that aloe vera, the original
                          natural sunburn soother, has a variety of skin-healthy
                          benefits. Target whatever skin issue {`you've`} got
                          (be it irritated, discolored, or sun-damaged skin) and
                          gentle enough to prevent dryness.
                        </p>
                        <p className="font-medium green">
                          30 min
                          <br />
                          300 IDR
                        </p>
                      </div>
                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of 15% Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="tab-pane fade" id="pills-hand">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          RESHINE AND BUFF
                        </h2>
                      </div>
                      <div className="col-md-7 mb30 mt-0 mx-auto text-center">
                        <p>
                          Your hands and feet are the hardest working parts of
                          your body, and they deserve more than just a basic
                          manicure or pedicure. Here at Re Massage Studio, we
                          offer hands and feet care treatments that focus on the
                          health and well-being of these often neglected areas
                          that go beyond mere aesthetics.
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">HAND CARE</p>
                        <div className="mb30">
                          <p>
                            Indulge in our hand treatment that goes beyond
                            skin-deep to give your hands luxurious care and
                            revitalization. Your hands deserve a touch of bliss
                            and a {`"handful"`} of rejuvenation.
                          </p>
                          <p className="italic green mb-0">Treatment Steps</p>
                          <p>
                            Nail care (trimming, basic shaping, and cuticle
                            care) + Hand massage + Hand exfoliation + Milk hand
                            soak + Moisturizer
                          </p>
                          <p className="font-medium green">60 min / 370 IDR</p>
                        </div>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">FOOT CARE</p>
                        <div className="mb30">
                          <p>
                            Step into a world of bliss and give your feet a
                            treat with our feet treatment experience. Designed
                            to revitalize and restore tired feet, our
                            specialized care will leave you feeling
                            {`"toe"-tally`} pampered and take the day!
                          </p>
                          <p className="italic green mb-0">Treatment Steps</p>
                          <p>
                            Nail care (trimming, basic shaping, and cuticle
                            care) + Callus Removal + Feet massage + Feet
                            exfoliation + Milk foot soak + Moisturizer
                          </p>
                          <p className="font-medium green">75 min / 420 IDR</p>
                        </div>
                      </div>

                      <div className="col-sm-12 mt-0 text-center">
                        <p className="sm-heading">QUICK FIX</p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="font-bold green">Sport Manicure</p>
                        <p>Nail trimming, basic shaping, cuticle care</p>
                        <p className="font-medium green">45 min / 270 IDR</p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="font-bold green">Sport Pedicure</p>
                        <p>
                          Nail trimming, basic shaping, cuticle care, callus
                          removal
                        </p>
                        <p className="font-medium green">45 min / 290 IDR</p>
                      </div>
                      {/*
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="font-bold green">
                          Express Manicure / Pedicure
                        </p>
                        <p>Nail trimming, basic shaping, regular polish</p>
                        <p className="font-medium green">45 min / 250 IDR</p>
                      </div>
                      */}

                      <div className="col-sm-12 mb30 mt-0 text-center">
                        <p className="border-top pt-4 sm-heading">
                          ADDITIONAL SERVICE
                        </p>
                        <div className="mb30">
                          <p className="font-medium green">
                            Regular Nail Polish
                            <br />
                            30 min / 130 IDR
                            <br />
                            Gel Nail Polish
                            <br />
                            30 min / 200 IDR
                            <br />
                            Gel Nail removal (hands/feet)
                            <br />
                            30 min / 100 IDR
                          </p>
                        </div>
                      </div>
                      <div className="col-sm-12 small italic text-center">
                        <p className="mb-0">
                          All additional service {`can't`} be taken
                          individually, it must be taken either with hands or
                          feet care
                        </p>
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of 15% Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="tab-pane fade" id="pills-ritual">
                    <div className="row">
                      <div className="col-sm-6 mx-auto mb30"><div className="d-inline-block position-relative text-white">
  
                        <img src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1790822211/Re%20Day%20Spa%20Website/hand-applying-scrub_xblexh.jpg" className="img-fluid"/>

                          <div className="bottom-0 p-4 position-absolute">
                            <p className="sm-heading">Body Revive</p>
                            <p className="">Our spa-goesrs{`'`} favourite pick! Massage is a spa essential, buy why stop there? Add a refreshing body exfoliation for that extra touch of renewal. Feel lighter, smoother, and completely refreshed from head to toe, with relaxed muiscles and soft, polished skin.</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-7 mx-auto mb30 mt-0 text-center">
                        <p className="font-medium green">105 mins <br /> 680 IDR</p>
                        <p className="green italic mb-0">Treatment Steps</p>
                        <p>60 mins Balinese Massage + 45 mins Body Scrub of your choice</p>
                        <p className="ft-12 lh-base mb-0">
                          <strong className="green">Upgrade:</strong>
                        </p>
                        <div className="ft-12 lh-base">
                          
                          <div className="row">
                            <div className="col-md-6">Change to 90 mins Balinese Massage</div>
                            <div className="col-md-6 green">+ 130 IDR</div>
                          </div>

                          <div className="row">
                            <div className="col-md-6">Change to 60 mins Deep Tissue Massage</div>
                            <div className="col-md-6 green">+ 30 IDR</div>
                          </div>

                          <div className="row">
                            <div className="col-md-6">Change to 90 mins Deep Tissue Massage</div>
                            <div className="col-md-6 green">+ 150 IDR</div>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of 15% Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="tab-pane fade" id="pills-kiddie">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">KIDDIE</h2>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">KIDDIE MASSAGE</p>
                        <p className="font-bold green">BODY MASSAGE</p>
                        <p>
                          Immune boosting massage for the little one. Relaxes
                          and make them easier to sleep soundly at night.
                        </p>
                        <p className="font-medium green">
                          60 / 90 min
                          <br />
                          310 / 430 IDR
                        </p>
                        <p className="font-bold green">FOOT MASSAGE</p>
                        <p>
                          When they walk around all day after family fun
                          activities and need some pampering too. You can have
                          perfect bonding time together with this massage.
                        </p>
                        <p className="font-medium green">
                          30 / 60 min
                          <br />
                          160 / 280 IDR
                        </p>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">KIDDIE NAIL CARE</p>
                        <p className="font-bold green">
                          Mini Manicure{" "}
                          <span className="font-medium">45 min / 220 IDR</span>
                        </p>
                        <p>Nails trimming & nail polish</p>
                        <p className="font-bold green">
                          Mini Pedicure{" "}
                          <span className="font-medium">45 min / 220 IDR</span>
                        </p>
                        <p>Toenails trimming & nail polish</p>
                        <p className="font-bold green">
                          Mini Polish{" "}
                          <span className="font-medium">30 min / 150 IDR</span>
                        </p>
                        <p className="font-bold green">
                          Mini Trimming{" "}
                          <span className="font-medium">15 min / 100 IDR</span>
                        </p>
                      </div>
                      <div className="col-sm-12 small italic text-center">
                        <p className="mb-0">
                          These treatments are valid for kids age 2 - 10 years
                          old and height under 150cm (4.9 Ft)
                        </p>
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of 15% Government Tax
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section">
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
                  href="https://wa.me/6282266698020?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20spa%20treatment%20you%20offer."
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
                <Link href="/">
                  <a className="link-menu-mobile">HOME</a>
                </Link>
              </li>
              <li onClick={() => setShowMobileMenu(false)}>
                <Link href="/#about">
                  <a className="link-menu-mobile">ABOUT</a>
                </Link>
              </li>
              <li onClick={() => setShowMobileMenu(false)}>
                <Link href="/treatment-menu">
                  <a className="link-menu-mobile">TREATMENT</a>
                </Link>
              </li>
              <li onClick={() => setShowMobileMenu(false)}>
                <Link href="/#contact">
                  <a className="link-menu-mobile">CONTACT US</a>
                </Link>
              </li>
              <li>
                <Link href="faq">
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
