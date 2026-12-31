import React from "react";

export default function StructuredData({ type }) {
  const getStructuredData = () => {
    switch (type) {
      case "LocalBusiness":
        return {
          "@context": "https://schema.org",
          "@type": "DaySpa",
          name: "Re Massage Studio",
          description:
            "Authentic Balinese massage and day spa treatments in Petitenget, Seminyak, Bali. Traditional and contemporary wellness treatments crafted with local ingredients for ultimate relaxation and rejuvenation.",
          url: "https://remassagestudio.com",
          telephone: "+62-822-6669-8020",
          email: "care@remassagestudio.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jalan Petitenget 88D",
            addressLocality: "Seminyak",
            addressRegion: "Bali",
            addressCountry: "Indonesia",
            postalCode: "80361",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: "-8.676446",
            longitude: "115.153198",
          },
          openingHours: "Mo-Su 10:00-23:00",
          priceRange: "$$",
          image: [
            "https://res.cloudinary.com/dnnrll6sl/image/upload/v1703994196/main-hero_quxs5t.jpg",
            "https://res.cloudinary.com/dsq21hpwn/image/upload/v1672385242/Re%20Day%20Spa/treatment-1_bucbix.jpg",
          ],
          sameAs: [
            "https://www.facebook.com/remassagestudio/",
            "https://www.instagram.com/remassagestudio/",
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Spa Services - 2027 Menu",
            itemListElement: [
              // BED MASSAGES
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Gentle Relaxation (Soft Pressure Aromatherapy Massage)",
                  description:
                    "Our aromatherapy relaxation massage, designed to quiet the mind and soothe the body through gentle, flowing strokes with aromatic oil.",
                  category: "Bed Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "350000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "490000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "120 minutes",
                    price: "630000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Balanced Traditional Massage (Balinese Medium Pressure)",
                  description:
                    "Inspired by traditional Balinese massage techniques, combining acupressure, kneading, and rhythmic hand movements to ease muscle tension and improve circulation.",
                  category: "Bed Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "350000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "490000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "120 minutes",
                    price: "630000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Deeply Restorative (Deep Tissue Strong Pressure)",
                  description:
                    "Firmer, intensive massage working on deeper muscle layers using focused pressure, targeted deep tissue techniques, and gentle assisted stretching.",
                  category: "Bed Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "390000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "550000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "120 minutes",
                    price: "700000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Four Hands Massage",
                  description:
                    "Synchronized relaxation performed by two therapists moving in Balinese rhythm for twice the release and deep, effortless relaxation.",
                  category: "Bed Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "850000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "120 minutes",
                    price: "1000000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Hot Stone Massage",
                  description:
                    "Traditional Balinese massage enhanced with warm volcanic stones from Mt. Batur to melt away stubborn tension along key energy points.",
                  category: "Bed Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "600000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "120 minutes",
                    price: "730000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Dry Massage",
                  description:
                    "Targeted oil-free finger-pressure work along meridian lines to release blockages, improve nerve flow, and rebalance your body from head to toe.",
                  category: "Bed Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "390000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "550000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              // SOFA MASSAGES
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Customize Your Own Sofa Massage (Tech Neck Relief, Happy Feet Massage, or Intuitive Head Massage)",
                  description:
                    "Choose any combination of our sofa massages: Tech Neck Relief, Happy Feet Massage, or Intuitive Head Massage.",
                  category: "Sofa Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "30 minutes (single treatment only, cannot be split)",
                    price: "180000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "310000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "450000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "120 minutes",
                    price: "600000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Feet Warmth Therapy",
                  description:
                    "Foot and calf massage paired with warm volcanic stones to melt deep soreness and boost circulation.",
                  category: "Sofa Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "350000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "490000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Hands Warmth Therapy",
                  description:
                    "Soothing hand, neck, and shoulder bodywork with warm stones to ease grip fatigue, tension, and everyday stress.",
                  category: "Sofa Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "350000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "490000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              // FACIAL MASSAGES
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Re Signature Sculpting Facial",
                  description:
                    "Customized facial using focused sculpting massage to lift, define, and brighten using Sensatia Botanicals skincare (Hydrating, Calm, or Brighten).",
                  category: "Facial Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "650000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Age Reversal Facial",
                  description:
                    "Targeted anti-aging facial massage for the face, neck, and décolleté paired with LED Light Therapy to boost firmness and elasticity.",
                  category: "Facial Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "950000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Gua Sha & Accupressure Facial",
                  description:
                    "Traditional Gua Sha and acupressure techniques to release jaw tension, boost lymphatic drainage, de-puff, and restore natural radiance.",
                  category: "Facial Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "45 minutes",
                    price: "500000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Sun S.O.S Facial",
                  description:
                    "Instant cooling recovery for sun-kissed skin using real Aloe Vera and ice globe rollers to calm redness and lock back hydration.",
                  category: "Facial Massages",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "30 minutes",
                    price: "400000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              // HAIR TREATMENTS
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Scalp Purity Ritual",
                  description:
                    "Purifying scalp scrub and cooling hair mask wrapped in a warm towel, paired with a warm stone hand, neck, and shoulder massage.",
                  category: "Hair Treatments",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "650000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Heritage Hair Care",
                  description:
                    "Traditional Balinese Creambath including a wash, nourishing Makarizo hair-mask ritual, and relaxing scalp massage.",
                  category: "Hair Treatments",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "500000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Keratin Hair Renewal",
                  description:
                    "Restores lost keratin and seals the hair cuticle using Inaura products to tame frizz, boost elasticity, and add volume.",
                  category: "Hair Treatments",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "500000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              // NAIL CARE
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Hands Care",
                  description:
                    "Nail cleaning, trimming, basic shaping, hand massage & exfoliation, milk soak, and moisturizer.",
                  category: "Nail Care",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "390000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Feet Care",
                  description:
                    "Nail cleaning, trimming, basic shaping, callus cleaning, foot massage & exfoliation, milk soak, and moisturizer.",
                  category: "Nail Care",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "75 minutes",
                    price: "450000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Sport Manicure",
                  description:
                    "Quick fix nail trimming, basic shaping, and cuticle care.",
                  category: "Nail Care",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "45 minutes",
                    price: "290000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Sport Pedicure",
                  description:
                    "Quick fix nail trimming, basic shaping, and callus removal.",
                  category: "Nail Care",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "45 minutes",
                    price: "310000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              // BODY SCRUBS & MASKS
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Traditional Lulur Scrub",
                  description:
                    "Javanese-inspired exfoliating ritual blending turmeric, sandalwood, and fine rice powder followed by a cooling yogurt mask and shower.",
                  category: "Body Scrubs & Masks",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "45 minutes",
                    price: "450000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Bali Coffee Scrub",
                  description:
                    "Exfoliating scrub made with fresh local Bali coffee beans followed by a cooling yogurt mask and shower.",
                  category: "Body Scrubs & Masks",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "45 minutes",
                    price: "450000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Coconut & Vanilla Scrub",
                  description:
                    "Rich, moisturizing scrub with warm coconut and vanilla notes followed by a cooling yogurt mask and shower.",
                  category: "Body Scrubs & Masks",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "45 minutes",
                    price: "450000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Organic Aloe Body Mask",
                  description:
                    "Post-beach recovery using organic aloe vera to calm redness, cool UV-stressed skin, and restore deep hydration.",
                  category: "Body Scrubs & Masks",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "30 minutes",
                    price: "350000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              // SPA RITUALS
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Body Revive Ritual",
                  description:
                    "60 mins Balinese Massage + 45 mins body scrub of your choice (upgradeable to 90 mins or Deep Tissue Massage).",
                  category: "Spa Rituals",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "105 minutes",
                    price: "750000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Sunkissed Bliss Ritual",
                  description:
                    "60 mins Aromasense Massage + 30 mins Aloe body mask + 30 mins Sun SOS Facial.",
                  category: "Spa Rituals",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "150 minutes",
                    price: "1300000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Summer Glow Ritual",
                  description:
                    "60 mins Re Signature Sculpting Facial + 45 mins body scrub of your choice.",
                  category: "Spa Rituals",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "105 minutes",
                    price: "1000000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Totally Pampered Ritual",
                  description:
                    "60 mins Hands Care + 75 mins Feet Care + 15 mins Intuitive Head Massage.",
                  category: "Spa Rituals",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "150 minutes",
                    price: "850000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              // KIDDIE TREATMENTS
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Kiddie Body Massage",
                  description:
                    "Gentle pressure and age-appropriate body massage for kids aged 2–8 years old.",
                  category: "Kiddie Treatments",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "330000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "90 minutes",
                    price: "450000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Kiddie Foot Massage",
                  description:
                    "Gentle foot massage for kids aged 2–8 years old.",
                  category: "Kiddie Treatments",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "30 minutes",
                    price: "170000",
                    priceCurrency: "IDR",
                  },
                  {
                    "@type": "Offer",
                    name: "60 minutes",
                    price: "290000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Kiddie Mini Manicure (include polish)",
                  description:
                    "Mini manicure with polish for kids aged 2–8 years old.",
                  category: "Kiddie Treatments",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "45 minutes",
                    price: "230000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Kiddie Mini Pedicure (include polish)",
                  description:
                    "Mini pedicure with polish for kids aged 2–8 years old.",
                  category: "Kiddie Treatments",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "45 minutes",
                    price: "250000",
                    priceCurrency: "IDR",
                  },
                ],
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Kiddie Nail Trimming",
                  description:
                    "Gentle nail trimming for kids aged 2–8 years old.",
                  category: "Kiddie Treatments",
                },
                offers: [
                  {
                    "@type": "Offer",
                    name: "15 minutes",
                    price: "100000",
                    priceCurrency: "IDR",
                  },
                ],
              },
            ],
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            reviewCount: "727",
          },
        };
      case "FAQPage":
        return {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Do we need to book in advance?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "To ensure you receive all the spa treatments you want, advance booking is highly recommended. Customers may book up to one month in advance of their arrival.",
              },
            },
            {
              "@type": "Question",
              name: "What type of payments do you accept? And it is safe to pay online?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We accept all major credit card and cash. We also accept local Indonesian bank debit cards and bank transfer. We do not hold or share your credit card information. All online payments are made through a trustworthy booking system and payment gateway provider.",
              },
            },
            {
              "@type": "Question",
              name: "Why should I pay Deposit Payment?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Deposit payment is needed to secure your booking. This way we can confidently allocate the necessary resources and staff members to our committed customers.",
              },
            },
            {
              "@type": "Question",
              name: "What is your cancellation policy?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "All payments made are strictly non-refundable. Please make sure you allocate/choose your time wisely and fully committed before making an appointment with us.",
              },
            },
            {
              "@type": "Question",
              name: "When do I need to arrive before my appointment?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "You need to come at least 15 minutes before your scheduled appointment. It is because you need to fill-in a consultation form to better serve and personalise your treatment. If you are late for your appointment, you will only receive the remainder of what is left of your service.",
              },
            },
            {
              "@type": "Question",
              name: "What if I am coming late to my appointment?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Arriving late will mean that your treatment time is shortened. Your treatment will end on time, so the next guest will not be delayed. The full value of your treatment will be charged. Please plan your travel time wisely to get to our spa location.",
              },
            },
            {
              "@type": "Question",
              name: "Can I reschedule my appointment?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, you can reschedule your appointment. But you need to notify us at least 3 hours prior to your treatment. Reschedule is based on the time slot and therapist availability. Rescheduling less than 3 hours notice is not allowed. Additionally, please be aware that rescheduling is allowed within a maximum period of 7 days after the payment or deposit was made. Any rescheduling requests made beyond this timeframe may not be accommodated.",
              },
            },
            {
              "@type": "Question",
              name: "Do you sell gift vouchers?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, we do sell gift voucher. You can contact our reservation team for more detail information.",
              },
            },
            {
              "@type": "Question",
              name: "Does Re Massage Studio have a Membership program?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, we do have a Membership Program for our loyal customers. You can contact our reservation team for more details on the Membership Program price list and benefits.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer spa treatment for men?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, men also can come and have treatment at our spa. We pride ourselves on offering a wide range of professional treatments for both men and women. Our dedicated team of trained therapists is committed to providing a relaxing and therapeutic professional spa experience.",
              },
            },
            {
              "@type": "Question",
              name: "I am pregnant. Can I come to Re Massage Studio?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "You certainly can. We do offer treatments for expecting moms after their first trimester to enjoy a much needed pampering session. We use pregnancy safe products to ensure you can enjoy your treatments while having its benefits. We do not recommend any type of massage treatments using deep pressure, heat and foot massage at any time during pregnancy. Please consult with your physician for the best advice on which treatments are safe for your individual condition before making an appointment.",
              },
            },
            {
              "@type": "Question",
              name: "What if I had a certain medical condition? Can I still come and have treatments?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Upon arriving you are required to fill in our consultation. You MUST disclose all of your medical conditions in the form eq. injury, recent surgery, specific illness, chemotherapy, pregnancy, allergies, etc. Certain medical conditions can be affected by the spa experiences - particularly those involving extremes of temperature - may preclude you from having some of the treatments available, or may require us to adjust the treatment to accommodate any conditions. We use many essential oils within our treatments and spa experiences, please discuss any allergies you have with our staff prior to your treatment/spa entry. All bookings made are subject to change, based on the information given on the Consultation Form being assessed prior to your appointment. We reserve the right to refuse treatments if we feel it is not in the best interest of the customer.",
              },
            },
            {
              "@type": "Question",
              name: "Do you have a private treatment room or gender segregated room?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We understand and respect the privacy concerns of all our customers, including those with specific cultural or religious preference. We strive to create a comfortable and inclusive environment for everyone to enjoy their spa experience. While we currently only have one VIP room with two beds, and the rest of the massage beds upstair are separated by thick curtains that provide a high level of privacy. When curtains are drawn, they effectively shield the massage area from view, preventing anyone from peeking inside.",
              },
            },
            {
              "@type": "Question",
              name: "Can I choose to have male or female therapist?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We only have female therapists at our spa.",
              },
            },
            {
              "@type": "Question",
              name: "Do I have to completely undress? What should I wear during a body massage?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "You may undress to your level of comfort. We do provide single use/disposable panties for customers. Your therapist will leave the room so you can undress and lie on the massage bed, and you will be asked to cover your body with sarong provided. The therapist will only uncover the parts they are working on, so you will have privacy.",
              },
            },
            {
              "@type": "Question",
              name: "Should I shower after a massage?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We recommend not to shower right after a massage session. The water temperature can cause your muscles to tense up, which counter the benefit of massage itself. Heat from hot shower also can also increase the risk of dehydration. And by taking a shower immediately, you will wash off the massage oils that are supposed to be very good for your skin and health. We recommend you wait at least one hour to take a shower after your massage session. If you feel uncomfortable with the oil, instead of showering, you can ask our therapist to wipe some of the excess oil with damp cloth after your massage session.",
              },
            },
            {
              "@type": "Question",
              name: "Can I bring my kids to the spa?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! Having a fun spa day with kids can be a bonding experience. We love to welcome you and your kids to our spa. We offer spa treatments for kids aged 2–8 years old (parental consent is required for guests under 16, and a parent or guardian must remain present during the treatment).",
              },
            },
            {
              "@type": "Question",
              name: "Should I tip?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "In Bali, tipping your therapist is a nice gesture, but you do not have to do it if you do not want to. Tipping is optional, and you can adjust the amount based on how happy you are with the treatment. It is all up to you!",
              },
            },
            {
              "@type": "Question",
              name: "Where can I store my belongings?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We have lockers to store customers' belongings, each locker has a key to lock the locker, and customers will bring the key with them during the treatment. However we recommend that you leave any valuable items at home/accomodation, as we are not held responsible for any loss incurred.",
              },
            },
            {
              "@type": "Question",
              name: "Do you have parking space?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, we do have parking space for car and motorbike.",
              },
            },
          ],
        };
      default:
        return null;
    }
  };
  const structuredData = getStructuredData();
  if (!structuredData) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}