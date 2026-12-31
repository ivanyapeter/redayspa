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
        description="Explore our 2027 spa treatment menu in Petitenget, Seminyak. Featuring Balinese massages, deep tissue, sofa massages, Sensatia facials, hair spa, nail care, body scrubs, and curated spa rituals."
        keywords="spa treatments bali, massage menu 2027, balinese massage seminyak, deep tissue massage, facial treatment, body scrub, spa rituals, nail care seminyak, kids spa bali"
        ogTitle="Spa Treatment Menu - Re Massage Studio Seminyak"
        ogDescription="Discover our 2027 range of authentic Balinese spa treatments in Petitenget, Seminyak. Transparent pricing inclusive of government tax."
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
                      <img src="img/massage.svg" alt="Body & Sofa Massages" />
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
                      <img src="img/facial.svg" alt="Facial Massages" />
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
                      <img src="img/hair.svg" alt="Hair Treatments" />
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
                      <img src="img/scrub.svg" alt="Scrub & Mask" />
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
                      <img src="img/nail.svg" alt="Nail Care" />
                      <span className="treatment-category-text">
                        NAIL
                        <br />
                        CARE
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
                      <img src="img/ritual.svg" alt="Spa Rituals" />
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
                      <img src="img/kiddie.svg" alt="Kids Treatments" />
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
                  {/* TAB 1: BED MASSAGES & SOFA MASSAGES */}
                  <div className="tab-pane fade show active" id="pills-massage">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          BED MASSAGES — OUR SIGNATURE EXPERIENCE
                        </h2>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">GENTLE RELAXATION</p>
                        <p className="ft-12 italic green mb-2">Soft Pressure</p>
                        <p>
                          Our aromatherapy relaxation massage, designed to quiet
                          the mind and soothe the body through gentle, flowing
                          strokes with aromatic oil. Perfect for unwinding,
                          releasing everyday stress, and restoring a sense of
                          calm and well-being.
                        </p>
                        <p className="font-medium green">
                          60 / 90 / 120 mins
                          <br />
                          350 / 490 / 630 IDR
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">
                          BALANCED TRADITIONAL MASSAGE
                        </p>
                        <p className="ft-12 italic green mb-2">
                          Medium Pressure
                        </p>
                        <p>
                          Inspired by traditional Balinese massage techniques,
                          this treatment combines acupressure, kneading, and
                          rhythmic hand movements to ease muscle tension and
                          improve circulation. With balanced, medium pressure,
                          this massage helps restore flexibility, release
                          everyday stiffness, and leave your body feeling
                          refreshed and deeply relaxed.
                        </p>
                        <p className="font-medium green">
                          60 / 90 / 120 mins
                          <br />
                          350 / 490 / 630 IDR
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">DEEPLY RESTORATIVE</p>
                        <p className="ft-12 italic green mb-2">
                          Strong Pressure
                        </p>
                        <p>
                          Designed for those who prefer a firmer, more intensive
                          massage, this treatment works on deeper muscle layers
                          to release persistent tension and tightness. Combining
                          focused pressure, targeted deep tissue techniques, and
                          gentle assisted stretching, ideal for gym recovery,
                          post-surf, or desk posture.
                        </p>
                        <p className="font-medium green">
                          60 / 90 / 120 mins
                          <br />
                          390 / 550 / 700 IDR
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">FOUR HANDS MASSAGE</p>
                        <p className="ft-12 italic green mb-2">
                          Medium Pressure • Two Therapists
                        </p>
                        <p>
                          The art of synchronized relaxation, two therapists,
                          four hands moving in synchronized Balinese rhythm for
                          twice the release and deep, effortless relaxation.
                        </p>
                        <p className="font-medium green">
                          90 / 120 mins
                          <br />
                          850 / 1000 IDR
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">HOT STONE MASSAGE</p>
                        <p className="ft-12 italic green mb-2">
                          Medium Pressure • Heated Stones
                        </p>
                        <p>
                          Traditional Balinese massage enhanced with warm
                          volcanic stones from Mt. Batur to melt away stubborn
                          tension along key energy points.
                        </p>
                        <p className="font-medium green">
                          90 / 120 mins
                          <br />
                          600 / 730 IDR
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">DRY MASSAGE</p>
                        <p className="ft-12 italic green mb-2">
                          Focused Pressure • Oil-Free
                        </p>
                        <p>
                          Targeted finger-pressure work along meridian lines to
                          release blockages, improve nerve flow, and rebalance
                          your body from head to toe—no oil needed.
                        </p>
                        <p className="font-medium green">
                          60 / 90 mins
                          <br />
                          390 / 550 IDR
                        </p>
                      </div>

                      <div className="col-sm-12 mt-4">
                        <h2 className="treatment-heading mb24">
                          SOFA MASSAGES
                        </h2>
                      </div>

                      <div className="col-sm-8 mb30 p20 mt-0 r-5 mx-auto text-center bg-main">
                        <p className="sm-heading text-white">
                          CUSTOMIZE YOUR OWN MASSAGE
                        </p>
                        <p className="text-white">
                          Choose any combination of our sofa massages — Tech
                          Neck Relief, Happy Feet Massage, or Intuitive Head
                          Massage — and create your perfect session.
                        </p>

                        <p className="font-bold text-white mb-1">
                          TECH NECK RELIEF
                        </p>
                        <p className="text-white">
                          Releases stiffness from neck and shoulder area from
                          flights, laptops, and scrolling, finished with a
                          soothing hand massage to reset upper-body tension.
                        </p>

                        <p className="font-bold text-white mb-1">
                          HAPPY FEET MASSAGE
                        </p>
                        <p className="text-white">
                          For your lower legs to toes. A targeted reflexology
                          and rhythmic calf work to drain heaviness and restore
                          comfort after walking, training, or long days.
                        </p>

                        <p className="font-bold text-white mb-1">
                          INTUITIVE HEAD MASSAGE
                        </p>
                        <p className="text-white">
                          A soothing (dry) head massage with focused pressure
                          across scalp and temple points to ease tension and
                          boost circulation. Perfect for relieving headaches and
                          hangovers.
                        </p>

                        <p className="font-medium text-white mb-0">
                          30 mins* — IDR 180 *(single treatment only, cannot be
                          split)
                          <br />
                          60 mins — IDR 310
                          <br />
                          90 mins — IDR 450
                          <br />
                          120 mins — IDR 600
                        </p>
                      </div>

                      <div className="col-sm-12 text-center mt-2 mb-3">
                        <p className="sm-heading mb-1">MOMENT OF WARMTH</p>
                        <p className="col-md-7 mx-auto mb-4">
                          Ordinary foot or hand &amp; shoulder massages are easy
                          to find, so why not experience something a little more
                          special? Discover our unique sofa massage treatments
                          combining soothing techniques with heated volcanic
                          stones.
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="font-bold green">FEET WARMTH THERAPY</p>
                        <p>
                          Our foot and calf massage paired with warm volcanic
                          stones to melt deep soreness and boost circulation.
                        </p>
                        <p className="font-medium green">
                          60 / 90 mins
                          <br />
                          350 / 490 IDR
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="font-bold green">HANDS WARMTH THERAPY</p>
                        <p>
                          Soothing hand, neck, and shoulder bodywork with warm
                          stones to ease grip fatigue, tension, and everyday
                          stress.
                        </p>
                        <p className="font-medium green">
                          60 / 90 mins
                          <br />
                          350 / 490 IDR
                        </p>
                      </div>

                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of Government Tax
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* TAB 2: FACIAL MASSAGE */}
                  <div className="tab-pane fade" id="pills-facial">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          FACIAL MASSAGE
                        </h2>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">
                          RE SIGNATURE SCULPTING FACIAL
                        </p>
                        <p className="ft-12 italic green mb-2">
                          Lift, Tone, &amp; Custom Glow • Using Sensatia
                          Botanicals
                        </p>
                        <p>
                          A customized facial using focused sculpting massage to
                          lift, define, and brighten—includes cleansing,
                          exfoliation, warm steam, and targeted skincare. Choose
                          your focus:
                        </p>
                        <p className="ft-12 lh-base">
                          <strong>Hydrating:</strong> Quench dry, thirsty skin
                          <br />
                          <strong>Calm:</strong> Soothes sensitive, reactive
                          skin
                          <br />
                          <strong>Brighten:</strong> Revives dull skin &amp;
                          sunspots
                        </p>
                        <p className="font-medium green">
                          60 mins
                          <br />
                          IDR 650
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">AGE REVERSAL FACIAL</p>
                        <p className="ft-12 italic green mb-2">
                          Face, Neck &amp; Décolleté • Anti-Aging
                        </p>
                        <p>
                          Targeted anti-aging facial massage for the face, neck,
                          and décolleté paired with LED Light Therapy to boost
                          firmness, elasticity, and a youthful glow.
                        </p>
                        <p className="font-medium green">
                          90 mins
                          <br />
                          IDR 950
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">
                          GUA SHA &amp; ACCUPRESSURE FACIAL
                        </p>
                        <p className="ft-12 italic green mb-2">
                          Holistic • De-Puff &amp; Glow
                        </p>
                        <p>
                          Traditional Gua Sha and acupressure techniques to
                          release jaw tension, boost lymphatic drainage,
                          de-puff, and restore natural radiance.
                        </p>
                        <p className="font-medium green">
                          45 mins
                          <br />
                          IDR 500
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">SUN S.O.S FACIAL</p>
                        <p className="ft-12 italic green mb-2">
                          After Sun • Cooling Facial
                        </p>
                        <p>
                          Instant cooling recovery for sun-kissed skin using
                          real Aloe Vera and ice globe rollers to calm redness,
                          relieve heat, and lock back hydration.
                        </p>
                        <p className="font-medium green">
                          30 mins
                          <br />
                          IDR 400
                        </p>
                      </div>

                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* TAB 3: HAIR TREATMENTS */}
                  <div className="tab-pane fade" id="pills-hair">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          HAIR TREATMENTS
                        </h2>
                      </div>
                      <div className="col-md-7 mb30 mt-0 mx-auto text-center">
                        <p>
                          <strong>
                            Gentle Care for Hair Affected by Sun, Salt &amp;
                            Hard Water
                          </strong>
                          <br />A concentrated hair and scalp treatment using a
                          trusted Indonesian hair care brand known for its
                          effectiveness. Ideal for dry or damaged hair, it
                          leaves hair feeling smoother, stronger, and visibly
                          healthier.
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">SCALP PURITY RITUAL</p>
                        <p className="ft-12 italic green mb-2">
                          Cleansing Hair Treatment • Using Inaura
                        </p>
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
                          90 mins
                          <br />
                          IDR 650
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">HERITAGE HAIR CARE</p>
                        <p className="ft-12 italic green mb-2">
                          Traditional Balinese Creambath • Using Makarizo
                        </p>
                        <p>
                          Our traditional Balinese Creambath includes a wash and
                          nourishing hair-mask ritual with a relaxing scalp
                          massage. Choose your hair cream:
                        </p>
                        <p className="ft-12 lh-base">
                          <strong>Dark Chocolate:</strong> Deep moisture for dry
                          hair
                          <br />
                          <strong>Strawberry Yogurt:</strong> Shine boost for
                          dull hair
                          <br />
                          <strong>Mint Sorbet:</strong> Soothes itchy scalp and
                          flakes
                          <br />
                          <strong>Green Tea Butter:</strong> Repairs damaged
                          hair
                          <br />
                          <strong>Vanilla Milk:</strong> Smooths frizzy hair
                        </p>
                        <p className="font-medium green">
                          60 mins
                          <br />
                          IDR 500
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 mx-auto text-center">
                        <p className="sm-heading mb-1">KERATIN HAIR RENEWAL</p>
                        <p className="ft-12 italic green mb-2">Using Inaura</p>
                        <p>
                          Restores lost keratin and seals the hair cuticle to
                          tame frizz, boost elasticity, and leave hair smooth,
                          light, and full of volume.
                        </p>
                        <p className="font-medium green">
                          60 mins
                          <br />
                          IDR 500
                        </p>
                      </div>

                      <div className="col-sm-12 small italic text-center">
                        <p className="mb-1">
                          Treatment time may vary based on hair length and
                          thickness. Hair drying is provided for comfort and
                          convenience and{" "}
                          <strong>does not include blow-dry styling</strong>.
                        </p>
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* TAB 4: BODY SCRUBS & MASKS */}
                  <div className="tab-pane fade" id="pills-scrub">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          BODY SCRUBS &amp; MASKS
                        </h2>
                      </div>
                      <div className="col-md-7 mb30 mt-0 mx-auto text-center">
                        <p>
                          Our body scrubs are designed to gently exfoliate,
                          nourish, and refresh the skin. Please note that these
                          treatments <strong>do not include massage</strong>.
                          After each body scrub, the treatment is completed with
                          a cooling yogurt mask to help seal in moisture and
                          leave the skin soft and hydrated. Each session
                          concludes with a shower, which is included within the
                          treatment duration.
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">BODY SCRUBS</p>
                        <p className="font-bold green mb-1">
                          TRADITIONAL LULUR
                        </p>
                        <p>
                          A Javanese-inspired exfoliating ritual blending
                          turmeric, sandalwood, and fine rice powder to polish
                          dead skin and even out your skin tone.
                        </p>
                        <p className="font-bold green mb-1">
                          BALI COFFEE SCRUB
                        </p>
                        <p>
                          Made with fresh local Bali coffee beans to buff away
                          dead skin, boost circulation, and leave skin
                          noticeably smoother and firmer.
                        </p>
                        <p className="font-bold green mb-1">
                          COCONUT &amp; VANILLA SCRUB
                        </p>
                        <p>
                          A rich, moisturizing scrub with warm coconut and
                          vanilla notes to revive dull skin, leaving it soft,
                          silky, and glowing.
                        </p>
                        <p className="font-medium green">
                          45 mins
                          <br />
                          IDR 450
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">ORGANIC ALOE BODY MASK</p>
                        <p>
                          Nature{`'`}s ultimate post-beach recovery: organic
                          aloe vera calms redness, cools UV-stressed skin, and
                          restores deep hydration.
                        </p>
                        <p className="font-medium green">
                          30 mins
                          <br />
                          IDR 350
                        </p>
                      </div>

                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* TAB 5: NAIL CARE */}
                  <div className="tab-pane fade" id="pills-hand">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          NAIL CARE — HANDS &amp; FEET
                        </h2>
                      </div>
                      <div className="col-md-7 mb30 mt-0 mx-auto text-center">
                        <p>
                          <strong>More than Just Your Average Mani-Pedi</strong>
                          <br />
                          Our Hands &amp; Feet Care treatments focus on
                          cleanliness, comfort, and overall wellness, helping
                          maintain their natural strength and vitality.
                          <br />
                          <span className="italic green">
                            Treatment Steps: Nail care (cleaning, trimming,
                            basic shaping), callus cleaning (for Feet Care),
                            massage &amp; exfoliation, milk soak, moisturizer.
                          </span>
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">HANDS CARE</p>
                        <p>
                          Complete hand wellness treatment including nail care,
                          hand massage &amp; exfoliation, milk soak, and
                          moisturizer.
                        </p>
                        <p className="font-medium green">60 mins — IDR 390</p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">FEET CARE</p>
                        <p>
                          Complete foot wellness treatment including nail care,
                          callus cleaning, foot massage &amp; exfoliation, milk
                          soak, and moisturizer.
                        </p>
                        <p className="font-medium green">75 mins — IDR 450</p>
                      </div>

                      <div className="col-sm-12 mt-0 text-center">
                        <p className="sm-heading">QUICK FIX</p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="font-bold green">Sport Manicure</p>
                        <p>Nail trimming, basic shaping, cuticle care</p>
                        <p className="font-medium green">45 mins — IDR 290</p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="font-bold green">Sport Pedicure</p>
                        <p>Nail trimming, basic shaping, callus removal</p>
                        <p className="font-medium green">45 mins — IDR 310</p>
                      </div>

                      <div className="col-sm-12 mb30 mt-0 text-center">
                        <p className="border-top pt-4 sm-heading">
                          ADDITIONAL SERVICES
                        </p>
                        <p className="font-medium green">
                          Regular Nail Polish — 30 mins / IDR 150
                          <br />
                          Gel Nail Polish — 30 mins / IDR 250
                        </p>
                      </div>

                      <div className="col-sm-12 small italic text-center">
                        <p className="mb-1">
                          NOTE: Additional service can{`'`}t be taken
                          individually, it must be taken either with other
                          service.
                        </p>
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of Government Tax
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* TAB 6: SPA RITUALS */}
                  <div className="tab-pane fade" id="pills-ritual">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">SPA RITUALS</h2>
                      </div>

                      <div className="col-sm-6 mx-auto mb30">
                        <div className="d-inline-block position-relative text-white">
                          <img
                            src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1790822211/Re%20Day%20Spa%20Website/hand-applying-scrub_xblexh.jpg"
                            className="img-fluid"
                            alt="Body Revive Spa Ritual"
                          />
                          <div className="bottom-0 p-4 position-absolute">
                            <p className="sm-heading">Body Revive</p>
                            <p className="mb-0">
                              Our spa-goers{`'`} favorite pick! Massage is a spa
                              essential, but why stop there? Add a refreshing
                              body exfoliation for that extra touch of renewal.
                              Feel lighter, smoother, and completely refreshed
                              from head to toe, with relaxed muscles and soft,
                              polished skin.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="col-sm-7 mx-auto mb30 mt-0 text-center">
                        <p className="font-medium green">
                          105 mins <br /> IDR 750
                        </p>
                        <p className="green italic mb-0">Treatment Step:</p>
                        <p>
                          60 mins Balinese Massage + 45 mins body scrub of your
                          choice
                        </p>
                        <p className="ft-12 lh-base mb-1">
                          <strong className="green">Upgrade:</strong>
                        </p>
                        <div className="ft-12 lh-base mb-4">
                          <div className="row">
                            <div className="col-md-6">
                              Change to 90 mins Balinese Massage
                            </div>
                            <div className="col-md-6 green">+ IDR 130</div>
                          </div>
                          <div className="row">
                            <div className="col-md-6">
                              Change to 60 mins Deep Tissue massage
                            </div>
                            <div className="col-md-6 green">+ IDR 30</div>
                          </div>
                          <div className="row">
                            <div className="col-md-6">
                              Change to 90 mins Deep Tissue massage
                            </div>
                            <div className="col-md-6 green">+ IDR 150</div>
                          </div>
                        </div>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">SUNKISSED BLISS</p>
                        <p className="font-medium green mb-2">
                          150 mins — IDR 1300
                        </p>
                        <p>
                          Inspired by the soothing rhythm of the ocean and the
                          warmth of the tropics, this revitalizing ritual
                          invites you to surrender to a moment of pure
                          relaxation. A tropical escape designed to restore your
                          body, refresh your skin, and leave you feeling renewed
                          from head to toe.
                        </p>
                        <p className="ft-12 green mb-0">
                          <strong>Treatment Step:</strong>
                          <br />
                          60 mins Aromasense Massage + 30 mins Aloe body mask +
                          30 mins Sun SOS Facial
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading mb-1">SUMMER GLOW</p>
                        <p className="font-medium green mb-2">
                          105 mins — IDR 1000
                        </p>
                        <p>
                          A radiant skin renewal ritual. Inspired by the fresh,
                          sun-kissed feeling of summer, this revitalizing ritual
                          is designed to renew your skin and bring out its
                          natural radiance, leaving you feeling polished,
                          radiant, and beautifully renewed from head to toe.
                        </p>
                        <p className="ft-12 green mb-0">
                          <strong>Treatment Step:</strong>
                          <br />
                          60 mins Re Signature Sculpting Facial + 45 mins body
                          scrub of your choice
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 mx-auto text-center">
                        <p className="sm-heading mb-1">TOTALLY PAMPERED</p>
                        <p className="font-medium green mb-2">
                          150 mins — IDR 850
                        </p>
                        <p>
                          Treat yourself to a well-deserved moment of pampering
                          with this delightful head-to-toe care ritual. Begin
                          your journey with our hand and feet care experience,
                          and complete with a relaxing head massage, melting
                          away tension and leaving you feeling wonderfully
                          refreshed.
                        </p>
                        <p className="ft-12 green mb-0">
                          <strong>Treatment Step:</strong>
                          <br />
                          60 mins Hands Care + 75 mins Feet Care + 15 mins
                          Intuitive Head Massage
                        </p>
                      </div>

                      <div className="col-sm-12 small italic text-center">
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of Government Tax
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* TAB 7: KIDDIE TREATMENTS */}
                  <div className="tab-pane fade" id="pills-kiddie">
                    <div className="row">
                      <div className="col-sm-12">
                        <h2 className="treatment-heading mb24">
                          KIDDIE TREATMENTS
                        </h2>
                      </div>
                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">KIDDIE MASSAGE</p>
                        <p className="font-bold green mb-1">BODY MASSAGE</p>
                        <p>
                          Gentle pressure and age-appropriate body massage for
                          the little one to relax and sleep soundly.
                        </p>
                        <p className="font-medium green">
                          60 mins — IDR 330
                          <br />
                          90 mins — IDR 450
                        </p>
                        <p className="font-bold green mb-1">FOOT MASSAGE</p>
                        <p>
                          Soothing foot massage after a fun day of family
                          activities in Bali.
                        </p>
                        <p className="font-medium green">
                          30 mins — IDR 170
                          <br />
                          60 mins — IDR 290
                        </p>
                      </div>

                      <div className="col-sm-6 mb30 mt-0 text-center">
                        <p className="sm-heading">KIDDIE NAIL CARE</p>
                        <p className="font-bold green mb-1">
                          Mini Manicure (include polish)
                        </p>
                        <p className="font-medium green">45 mins — IDR 230</p>

                        <p className="font-bold green mb-1">
                          Mini Pedicure (include polish)
                        </p>
                        <p className="font-medium green">45 mins — IDR 250</p>

                        <p className="font-bold green mb-1">Nail Trimming</p>
                        <p className="font-medium green">15 mins — IDR 100</p>
                      </div>

                      <div className="col-sm-12 small italic text-center">
                        <p className="mb-1">
                          <strong>T&amp;C for kids treatment:</strong> These
                          treatments are valid for kids age 2 – 8 years old,
                          using gentle pressure and age-appropriate massage
                          techniques. Guests aged 9 years and above will be
                          charged according to our regular massage menu. For
                          guests under 16 years old, parental consent is
                          required, and a parent or guardian must remain present
                          during the treatment.
                        </p>
                        <p className="green mb-0">
                          All prices are in thousands of Rupiah and are
                          inclusive of Government Tax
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
            <img src="img/toggle.svg" className="img-fluid" alt="Open menu" />
          </button>
        </div>

        <div className={clsx("mobile-menu", showMobileMenu && "show")}>
          <div className="mm-header">
            <Link href="/">
              <a>
                <img
                  src="https://res.cloudinary.com/dnnrll6sl/image/upload/v1704902543/logo-cream_o8xrc1.svg"
                  className="logo-menu"
                  alt="Re Massage Studio"
                />
              </a>
            </Link>

            <div className="btn-close-menu">
              <button
                className="btn btn-for-close"
                onClick={() => setShowMobileMenu(false)}
              >
                <img
                  src="img/close.svg"
                  className="img-fluid"
                  alt="Close menu"
                />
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
                  href="https://www.facebook.com/pages/Re-Massage-Studio/"
                  target="_blank"
                  className="social-link"
                  rel="noreferrer"
                >
                  <img
                    src="img/ico-facebook.svg"
                    className="img-fluid"
                    alt="Facebook"
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/remassagestudio"
                  className="social-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="img/ico-instagram.svg"
                    className="img-fluid"
                    alt="Instagram"
                  />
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
