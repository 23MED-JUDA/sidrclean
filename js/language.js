(() => {
  const translations = {
    en: {
      announcement:"Professional care for your home, down to the details",navHome:"Home",navServices:"Services",navAbout:"About",navContact:"Contact",bookNow:"Book now",
      heroEyebrow:"SIDRCLEAN HOME CARE",heroTitle:"A cleaner home<br><em>with thoughtful care.</em>",heroText:"Professional cleaning for homes, villas, sofas and carpets, with an easy booking experience and attention to every detail.",heroCta:"Book your service",exploreServices:"Explore services",heroNote:"Comfort starts with a clean home.",visualTagTitle:"A fresher space",visualTagText:"Care in every corner",proofTitle:"Care in every detail",proofText:"From your first message to the finished service",floatingLabel:"Home care with you in mind",promiseIntro:"A clearer, easier cleaning experience",servicesIntro:"Thoughtful cleaning solutions for every space, with clear details and a comfortable experience.",servicesFooter:"Every service starts by understanding what you need.",aboutMore:"Discover more about us",
      trust1:"Attention to detail",trust2:"Easy booking",trust3:"Clear service details",trust4:"Comfort at home",servicesEyebrow:"WHAT WE DO",servicesTitle:"A cleaner space <em>for better living.</em>",allServices:"All services",serviceHome:"Home cleaning",serviceHomeDesc:"Freshness and care in every room.",serviceSofa:"Sofa cleaning",serviceSofaDesc:"Thoughtful care for fabrics and seats.",serviceCarpet:"Carpet cleaning",serviceCarpetDesc:"Care for carpet texture and appearance.",serviceDeep:"Deep cleaning",
      featureCaption:"A space that feels like comfort",whyEyebrow:"THE SIDRCLEAN DIFFERENCE",whyTitle:"The difference is in details<br><em>and comfort in the experience.</em>",whyText:"We believe a good cleaning experience starts with easy communication and clear service information, then continues with care for every space in your home.",benefit1Title:"Clear services",benefit1Text:"Know what is included before you request.",benefit2Title:"Simple booking steps",benefit2Text:"Choose a service, date and send your details.",benefit3Title:"A comfortable experience",benefit3Text:"Clear information at every step.",
      stepsEyebrow:"HOW IT WORKS",stepsTitle:"Four simple steps<br><em>and we take it from there.</em>",stepsText:"We designed the booking journey to be direct and clear.",step1Title:"Choose a service",step1Text:"Select the cleaning service you need.",step2Title:"Choose a date",step2Text:"Pick your preferred day and time.",step3Title:"Your details",step3Text:"Add your contact and service location.",step4Title:"Send your request",step4Text:"Review the details and submit your request.",
      ctaEyebrow:"A FRESH START",ctaTitle:"Ready for a space that feels fresh?",ctaText:"Choose the service you need and start your booking in minutes.",ctaButton:"Start booking",footerText:"Professional care for your space, with a simpler booking experience.",footerLinks:"Quick links",footerServices:"Our services",footerContact:"Contact",rights:"All rights reserved.",footerMade:"Made with care for your comfort.",
      servicesPageTitle:"Services designed <em>around your home.</em>",servicesPageText:"Choose the service that fits your needs and send your request with ease.",detailHome:"Home cleaning for your living spaces, helping care for everyday details. The exact scope and price will be confirmed with the approved service list.",detailSofa:"Care for sofas, seats and upholstery. The method depends on fabric type and item condition; details are confirmed before the request is approved.",detailCarpet:"Cleaning that considers carpet type and dimensions, with pricing based on the company's approved unit.",detailDeep:"A more detailed clean for areas that need extra attention. Included tasks are defined before booking confirmation.",bookService:"Book this service",
      bookingEyebrow:"BOOK YOUR SERVICE",bookingTitle:"Start your <em>booking request.</em>",bookingIntro:"Complete the details below to submit a request. The SIDRCLEAN team will confirm availability and details.",bookingStep1:"Service details",chooseService:"Choose a service",selectPlaceholder:"Select an option",cityLabel:"City",cityPlaceholder:"e.g. Riyadh",districtLabel:"District",districtPlaceholder:"District name",propertyLabel:"Property type",apartment:"Apartment",villa:"Villa",other:"Other",continue:"Continue",bookingStep2:"Preferred date and details",dateLabel:"Preferred date",timeLabel:"Preferred time",morning:"Morning",afternoon:"Afternoon",evening:"Evening",detailsLabel:"Additional details (optional)",detailsPlaceholder:"Add any details that may help us understand your request",back:"Back",bookingStep3:"Your contact details",nameLabel:"Full name",mobileLabel:"Mobile number",addressLabel:"Full address",consent:"I agree to be contacted about this booking request.",sendBooking:"Submit booking request",bookingAsideTitle:"One step closer to a fresher home.",bookingAsideText:"This form is an initial request only. The company team will confirm pricing, availability and service time.",aside1:"Choose your service and location.",aside2:"Select a preferred date and time.",aside3:"Share your contact details.",
      aboutTitle:"We believe comfort <em>starts at home.</em>",aboutIntro:"A brand focused on a clear, comfortable home-cleaning experience, from the first booking step to the details of the service.",ourApproach:"OUR APPROACH",aboutHeading:"Simple experience,<br><em>care in every detail.</em>",aboutBody:"We focus on presenting services and information clearly, making booking requests easy, and helping customers understand what happens next. This page will be updated with official company information once approved.",
      contactTitle:"We would love <em>to hear from you.</em>",contactIntro:"For questions and service requests, message us on WhatsApp or send a booking request.",contactBookingTitle:"Booking requests",contactBookingText:"Use the booking form to share the service, location and preferred date.",startBooking:"Start a booking request",contactPhoneTitle:"WhatsApp",contactPhoneText:"Send us your request details or your question on WhatsApp.",openWhatsapp:"Open WhatsApp",whatsapp:"WhatsApp",waNote:"WhatsApp will open with your booking details in the message. Press send there to deliver the request."
    }
  };
  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value) el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const value = dict[el.dataset.i18nPlaceholder];
      if (value) el.placeholder = value;
    });
    document.querySelectorAll(".lang-switch").forEach(btn => btn.textContent = lang === "ar" ? "EN" : "عربي");
    localStorage.setItem("sidrclean-language", lang);
  }
  const saved = localStorage.getItem("sidrclean-language") || "ar";
  // English is opt-in; Arabic copy remains the default.
  window.SIDRCLEAN_LANGUAGE = saved;
  window.SIDRCLEAN_SET_LANGUAGE = applyLanguage;
  document.addEventListener("DOMContentLoaded", () => {
    if (saved === "en") applyLanguage("en");
    document.querySelectorAll(".lang-switch").forEach(btn => btn.addEventListener("click", () => {
      const next = document.documentElement.lang === "ar" ? "en" : "ar";
      if (next === "ar") { localStorage.setItem("sidrclean-language", "ar"); location.reload(); }
      else applyLanguage("en");
    }));
  });
})();