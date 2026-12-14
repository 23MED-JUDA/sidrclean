/* SIDRCLEAN | English translations and language toggle. Arabic defaults are in each HTML page. */
(() => {
  // ===== English page and component copy =====
  const translations = {
    en: {
      announcement:
        "Sidr Clean — a standard of clean that fits the details of your life",
      navHome: "Home",
      navServices: "Services",
      navAbout: "About",
      navContact: "Contact",
      bookNow: "Book now",
      heroEyebrow: "SIDRCLEAN HOME CARE",
      heroTitle: "A standard of clean<br><em>that fits your life.</em>",
      heroText:
        "Sidr Clean is a cleaning company in Dammam, specialising in homes, apartments, villas, majlis seating, sofas and carpets. We arrive at the agreed time, with a trained team and materials that are safe for furniture and fabrics, at a clear price you know before the work starts.",
      heroCta: "Book your service",
      exploreServices: "Explore services",
      visualTagTitle: "A fresher space",
      visualTagText: "Care in every corner",
      proofTitle: "Care in every detail",
      proofText: "From your first message to the finished service",
      floatingLabel: "Home care with you in mind",
      promiseIntro: "Values we work by on every visit",
      servicesIntro:
        "Thoughtful cleaning solutions for every space, with clear details and a comfortable experience.",
      servicesFooter:
        "Prices are published, and the final price is agreed before the visit.",
      aboutMore: "Discover more about us",
      trust1: "Quality and attention to detail",
      trust2: "On-time arrival",
      trust3: "Transparent, clear pricing",
      servicesEyebrow: "WHAT WE DO",
      servicesTitle: "A cleaner space <em>for better living.</em>",
      allServices: "All services",
      serviceHome: "Home cleaning",
      serviceHomeDesc:
        "Full cleaning of floors, rooms, kitchen and bathrooms, with the spaces tidied when we finish.",
      serviceSofa: "Majlis and sofa cleaning",
      serviceSofaDesc:
        "Sofas and majlis seating washed the right way for each fabric, with dust drawn out from deep in the cushions and stains and odours removed.",
      serviceSteam: "Steam cleaning",
      serviceSteamDesc:
        "Steam cleaning and sanitising for furnishings and surfaces, lifting grease and deep stains without harsh chemicals.",
      servicePest: "Pest control",
      serviceTank: "Water tank cleaning and sanitising",
      serviceInsulation: "Tank insulation",
      serviceBirds: "Pigeon deterrent installation",
      servicePool: "Swimming pool cleaning",
      serviceContracts: "Cleaning contracts for shops and facades",
      featureCaption: "A space that feels like comfort",
      whyEyebrow: "WHY SIDRCLEAN",
      whyTitle: "We built our work<br><em>on three points.</em>",
      whyText:
        "Sidr Clean started from a familiar observation: what bothers customers most about cleaning services is not the result itself but the uncertainty around it — a price that changes on arrival, a corner that was never cleaned, or a visit that arrives late with no explanation.",
      benefit1Title: "A written scope of service",
      benefit1Text: "You know what is included and what is not.",
      benefit2Title: "A price agreed before the visit",
      benefit2Text: "No extra cost appears after the work starts.",
      benefit3Title: "A team that knows each fabric",
      benefit3Text:
        "Every fabric and floor is treated in its own way, instead of everything being treated the same.",
      stepsEyebrow: "HOW IT WORKS",
      stepsTitle: "Four simple steps<br><em>and we take it from there.</em>",
      stepsText: "We designed the booking journey to be direct and clear.",
      step1Title: "Choose a service",
      step1Text: "Select the cleaning service you need.",
      step2Title: "Choose a date",
      step2Text: "Pick your preferred day and time.",
      step3Title: "Your details",
      step3Text: "Add your contact and service location.",
      step4Title: "Send your request",
      step4Text: "Review the details and submit your request.",
      pricingEyebrow: "PRICING",
      pricingTitle:
        "Published prices,<br><em>known before the work starts.</em>",
      pricingIntro:
        "These are the starting prices for each service. The final price is agreed before the visit, and no extra cost appears after the work starts.",
      priceFrom: "Starts from",
      currencySar: "SAR",
      priceByAgreement: "By agreement",
      priceFree: "Free",
      priceApartment: "3-bedroom apartment with a living room (preparatory)",
      priceFacades: "Shop facade cleaning",
      pricePestVillas: "Pest control — villas",
      pricePestFlats: "Pest control — apartments",
      priceTankVilla: "Villa water tanks (ground and rooftop)",
      priceBird: "Pigeon deterrent installation",
      priceRodents: "Rodent control",
      priceContracts: "Annual contracts for shops",
      priceVisit: "Visit and inspection",
      priceNoteInspection: "Final price after inspection",
      priceNoteArea: "Based on area",
      priceNoteMeter: "Per metre",
      priceNoteDiscount: "20% off the annual contract",
      priceNoteBeforePrice: "Before the price is set",
      ctaEyebrow: "A FRESH START",
      ctaTitle: "Ready for a space that feels fresh?",
      ctaText: "Choose the service you need and start your booking in minutes.",
      ctaButton: "Start booking",
      footerText:
        "A standard of clean that fits the details of your life — cleaning services for homes, apartments, villas, majlis seating, sofas and carpets in Dammam.",
      footerLinks: "Quick links",
      footerServices: "Our services",
      footerContact: "Contact",
      rights: "All rights reserved.",
      footerMade: "Made with care for your comfort.",
      footerHours: "Sat – Thu 9:00 am – 9:00 pm · Fri 2:00 pm – 9:00 pm",
      servicesPageTitle: "Services designed <em>around your home.</em>",
      servicesPageText:
        "Choose the service that fits your needs and send your request with ease.",
      detailServiceHome:
        "Full cleaning of floors, rooms, kitchen and bathrooms, with the spaces tidied when we finish.",
      detailServiceSofa:
        "Sofas and majlis seating washed the right way for each fabric, with dust drawn out from deep in the cushions and stains and odours removed.",
      detailServiceSteam:
        "Steam cleaning and sanitising for furnishings and surfaces, lifting grease and deep stains without harsh chemicals.",
      detailServicePest:
        "Treatment and spraying for villas, apartments and shops with licensed materials, with the result followed up after the work.",
      detailServiceTank:
        "We empty tanks on rooftops and floors, remove the sediment, wash the walls, then sanitise and rinse them before refilling.",
      detailServiceInsulation:
        "Insulating the tank from the inside to keep water in, prevent leaks and stop algae forming.",
      detailServiceBirds:
        "Fitting pigeon netting on roofs, windows and openings to protect the place from birds gathering and contamination.",
      detailServicePool:
        "Cleaning and sanitising pools, cleaning the walls and floor, and balancing the water level.",
      detailServiceContracts:
        "Monthly and annual contracts for shops, with shop facades cleaned on a regular schedule.",
      bookService: "Book this service",
      pricingHint:
        "Prices are published, and the final price is agreed before the visit.",
      viewPricing: "Published prices",
      tankStepsEyebrow: "TANK CLEANING STEPS",
      tankStepsTitle: "Six steps<br><em>to clean and sanitise a tank.</em>",
      tankStepsText: "We follow these steps in order on every tank.",
      tankStep1Title: "Inspect the tank",
      tankStep1Text: "We inspect the tank from the inside before starting.",
      tankStep2Title: "Empty and rinse",
      tankStep2Text:
        "We empty the water and rinse the mud and sediment off the bottom.",
      tankStep3Title: "Pressure wash",
      tankStep3Text:
        "We wash the walls, floor and ceiling, and remove algae and rust.",
      tankStep4Title: "Full sanitising",
      tankStep4Text:
        "We sanitise the whole tank with materials that are safe for drinking water.",
      tankStep5Title: "Rinse and clean the opening",
      tankStep5Text:
        "We rinse the tank and clean the opening, the lid and the float.",
      tankStep6Title: "Refill",
      tankStep6Text: "We refill the tank and make sure the water is clean.",
      bookingEyebrow: "BOOK YOUR SERVICE",
      bookingTitle: "Start your <em>booking request.</em>",
      bookingIntro:
        "Complete the details below to submit a request. The SIDRCLEAN team will confirm availability and details.",
      bookingStep1: "Service details",
      chooseService: "Choose a service",
      selectPlaceholder: "Select an option",
      cityLabel: "City",
      cityPlaceholder: "Dammam",
      districtLabel: "District",
      districtPlaceholder: "District name",
      propertyLabel: "Property type",
      apartment: "Apartment",
      villa: "Villa",
      other: "Other",
      continue: "Continue",
      bookingStep2: "Preferred date and details",
      dateLabel: "Preferred date",
      timeLabel: "Preferred time",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
      hoursHint:
        "Working hours: Saturday to Thursday 9:00 am – 9:00 pm, and Friday 2:00 pm – 9:00 pm.",
      detailsLabel: "Additional details (optional)",
      detailsPlaceholder:
        "Add any details that may help us understand your request",
      back: "Back",
      bookingStep3: "Your contact details",
      nameLabel: "Full name",
      mobileLabel: "Mobile number",
      addressLabel: "Full address",
      consent: "I agree to be contacted about this booking request.",
      sendBooking: "Submit booking request",
      bookingAsideTitle: "One step closer to a fresher home.",
      bookingAsideText:
        "This form is an initial request only. The company team will confirm pricing, availability and service time.",
      aside1: "Choose your service and location.",
      aside2: "Select a preferred date and time.",
      aside3: "Share your contact details.",
      policyEyebrow: "CANCELLATION AND RESCHEDULING",
      policyTitle: "Change your visit<br><em>or cancel the booking.</em>",
      policyIntro:
        "You can change your visit or cancel the booking over WhatsApp, in the cases below.",
      policy1Title: "More than 24 hours before the visit",
      policy1Text:
        "You can change the time or cancel the booking free of charge over WhatsApp up to 24 hours before the visit.",
      policy2Title: "Less than 24 hours",
      policy2Text:
        "The visit can be rescheduled with no fee, or a nominal fee agreed before the visit.",
      policy3Title: "No access, or nobody at the site",
      policy3Text:
        "If nobody is at the site when we arrive, the visit is charged in full, or a nominal travel fee applies after a 15-minute wait.",
      policy4Title: "If we are late",
      policy4Text:
        "If we are more than 30 minutes late for the agreed time without explanation, you may cancel the booking with no fee.",
      aboutTitle: "We believe comfort <em>starts at home.</em>",
      aboutIntro:
        "Sidr Clean is a cleaning company in Dammam, specialising in homes, apartments, villas, majlis seating, sofas and carpets. We arrive at the agreed time, with a trained team and materials that are safe for furniture and fabrics, at a clear price you know before the work starts.",
      ourStory: "OUR STORY",
      aboutHeading: "Where we started<br><em>and how we work.</em>",
      aboutP1:
        "Sidr Clean started from a familiar observation: what bothers customers most about cleaning services is not the result itself but the uncertainty around it — a price that changes on arrival, a corner that was never cleaned, or a visit that arrives late with no explanation.",
      aboutP2:
        "So we built our work on three points: a written scope of service that tells you what is included and what is not, a price agreed before the visit, and a team that knows how to treat each type of fabric and floor in its own way, instead of treating everything the same.",
      aboutP3:
        "We serve homes, apartments, villas and majlis rooms, and we specialise in cleaning sofas and carpets. We use materials that are safe for children and pets, and we prepare our tools before arriving so your time is not spent on preparation.",
      aboutP4:
        "Our goal is simple: that you book with peace of mind, that you receive a space that is genuinely clean, and that you come back to us next time without a second thought.",
      valuesEyebrow: "OUR VALUES",
      valuesTitle: "Six values<br><em>we work by on every visit.</em>",
      value1Title: "Quality and attention to detail",
      value1Text:
        "We carry out every visit with care and precision, from the inspection to the last detail, and the actual result is how we measure our work.",
      value2Title: "On-time arrival",
      value2Text:
        "We respect your time and arrive at the agreed time. If any delay comes up, we tell you before it happens, not after.",
      value3Title: "Transparent, clear pricing",
      value3Text:
        "The price is agreed before the visit, and no extra cost appears after the work starts.",
      value4Title: "Safe materials",
      value4Text:
        "Purpose-made cleaning materials that are safe for children, pets and delicate fabrics, effective and without damage.",
      value5Title: "Continuous improvement",
      value5Text:
        "We follow the latest cleaning techniques and keep training the team, to hold the level of service.",
      value6Title: "The customer's comfort first",
      value6Text:
        "Our aim is not only to deliver a service but a comfortable experience that starts with the first message and ends with the space handed back to you.",
      contactTitle: "We would love <em>to hear from you.</em>",
      contactIntro:
        "For questions and service requests, message us on WhatsApp or send a booking request.",
      contactBookingTitle: "Booking requests",
      contactBookingText:
        "Use the booking form to share the service, location and preferred date.",
      startBooking: "Start a booking request",
      contactPhoneTitle: "WhatsApp",
      contactPhoneText:
        "Send us your request details or your question on WhatsApp.",
      openWhatsapp: "Open WhatsApp",
      whatsapp: "WhatsApp",
      waNote:
        "WhatsApp will open with your booking details in the message. Press send there to deliver the request.",
      hoursTitle: "Working hours",
      hoursText: "We take booking requests and messages at these times.",
      hoursStandard: "9:00 am – 9:00 pm",
      hoursFriday: "2:00 pm – 9:00 pm",
      daySat: "Saturday",
      daySun: "Sunday",
      dayMon: "Monday",
      dayTue: "Tuesday",
      dayWed: "Wednesday",
      dayThu: "Thursday",
      dayFri: "Friday",
      priceSectionTitle: "Price",
      priceOnInspection:
        "The price is set after inspection and agreed before the visit.",
      freeVisit: "The visit and inspection are free before the price is set.",
      priceByInspection: "After inspection",
      otherServicesEyebrow: "MORE SERVICES",
      otherServicesTitle: "Other services<br><em>you may need.</em>",
      priceFromLabel: "Starts from:",
      priceAfterInspection: "After inspection",
      reviewsEyebrow: "CUSTOMER REVIEWS",
      reviewsTitle: "What <em>our customers say.</em>",
      reviewsIntro:
        "Reviews we received from customers after the service, shown as they were written.",
      baBefore: "Before",
      baAfter: "After",
      baNote:
        "Illustrative photos showing the difference before and after cleaning.",
    },
  };
  // ===== Apply the selected language =====
  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (value) el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const value = dict[el.dataset.i18nPlaceholder];
      if (value) el.placeholder = value;
    });
    document
      .querySelectorAll(".lang-switch")
      .forEach((btn) => (btn.textContent = lang === "ar" ? "EN" : "عربي"));
    localStorage.setItem("sidrclean-language", lang);
  }
  // ===== Restore selection and wire the toggle =====
  const saved = localStorage.getItem("sidrclean-language") || "ar";
  // English is opt-in; Arabic copy remains the default.
  window.SIDRCLEAN_LANGUAGE = saved;
  window.SIDRCLEAN_SET_LANGUAGE = applyLanguage;
  document.addEventListener("DOMContentLoaded", () => {
    if (saved === "en") applyLanguage("en");
    document.querySelectorAll(".lang-switch").forEach((btn) =>
      btn.addEventListener("click", () => {
        const next = document.documentElement.lang === "ar" ? "en" : "ar";
        if (next === "ar") {
          localStorage.setItem("sidrclean-language", "ar");
          location.reload();
        } else applyLanguage("en");
      }),
    );
  });
})();
