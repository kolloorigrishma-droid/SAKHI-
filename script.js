"use strict";

const resourceData = {
  safety: {
    title: "Women's safety",
    intro: "For immediate danger, contact emergency services. For ongoing concerns, a local women’s support service may help you understand safe next steps.",
    resources: [
      { name: "Emergency Response Support System", kind: "Emergency · 112", description: "India’s single emergency number. Use for immediate danger or urgent police, fire, or medical assistance.", action: "Call 112", href: "tel:112" },
      { name: "Women’s Helpline", kind: "Women’s support · 181", description: "A women-focused support line. Service availability and arrangements vary across states and union territories; if unavailable, try 112.", action: "Call 181", href: "tel:181" },
      { name: "Find a nearby police station", kind: "Location-based", description: "Search a map for nearby police stations. Confirm the location and opening details with the provider before travelling.", action: "Search on Google Maps", mapQuery: "police station" },
      { name: "One Stop Centre information", kind: "Government service", description: "One Stop Centres can connect women affected by violence with support services. Find a local centre through an official ministry listing or map search.", action: "Search official listings", href: "https://spniwcd.wcd.gov.in/" }
    ]
  },
  domestic: {
    title: "Domestic violence",
    intro: "You deserve to be safe at home and in your relationships. If it is safe for you, reach out to a helpline, One Stop Centre, or legal aid service.",
    resources: [
      { name: "Women’s Helpline", kind: "Women’s support · 181", description: "Call for women-focused support where the service is operating. Availability differs by state / UT; use 112 if you are in immediate danger.", action: "Call 181", href: "tel:181" },
      { name: "Emergency Response Support System", kind: "Emergency · 112", description: "Contact emergency response if there is an immediate threat or urgent need for assistance.", action: "Call 112", href: "tel:112" },
      { name: "One Stop Centres", kind: "Government service", description: "Government-supported centres can connect women affected by violence with locally available support. Ask about services and access before travelling.", action: "Visit Ministry of Women & Child Development", href: "https://spniwcd.wcd.gov.in/" },
      { name: "Free legal aid", kind: "Legal support", description: "NALSA explains free legal services, eligibility and how to apply through Legal Services Authorities.", action: "Explore legal aid", href: "https://nalsa.gov.in/legal-aid/" }
    ]
  },
  workplace: {
    title: "Workplace harassment",
    intro: "You may have options both within your organisation and through official channels. Keep only the records that are safe for you to keep.",
    resources: [
      { name: "SHe-Box", kind: "Government portal", description: "The Government of India portal for workplace sexual harassment complaints and information about the complaint process.", action: "Visit SHe-Box", href: "https://shebox.wcd.gov.in/" },
      { name: "Internal Committee", kind: "Workplace support", description: "For workplaces covered by the POSH framework, you can ask your organisation about its Internal Committee and complaint procedure.", action: "Read the POSH Act on India Code", href: "https://www.indiacode.nic.in/" },
      { name: "Free legal aid", kind: "Legal support", description: "NALSA provides information on free legal services, who may be eligible, and application steps.", action: "Explore legal aid", href: "https://nalsa.gov.in/legal-aid/" },
      { name: "Women’s Helpline", kind: "Women’s support · 181", description: "Call for women-focused support where available in your state / UT. Availability varies; use 112 for immediate danger.", action: "Call 181", href: "tel:181" }
    ]
  },
  legal: {
    title: "Legal assistance",
    intro: "Legal Services Authorities operate across India. NALSA provides information about free legal aid and how to approach your local authority.",
    resources: [
      { name: "NALSA — Free Legal Aid", kind: "Official legal services", description: "Learn what free legal services can include, eligibility criteria, and how to apply.", action: "Read NALSA’s guidance", href: "https://nalsa.gov.in/legal-aid/" },
      { name: "Find a District Legal Services Authority", kind: "Location-based", description: "Search for a nearby District Legal Services Authority (DLSA). Confirm contact details, eligibility and visiting hours directly.", action: "Search on Google Maps", mapQuery: "District Legal Services Authority" },
      { name: "India Code", kind: "Official law database", description: "Search central and state legislation from the Government of India’s official legislative department database.", action: "Browse India Code", href: "https://www.indiacode.nic.in/" },
      { name: "Women’s Helpline", kind: "Women’s support · 181", description: "May help connect you to women-focused services in participating states / UTs. Availability varies by location.", action: "Call 181", href: "tel:181" }
    ]
  },
  financial: {
    title: "Financial support",
    intro: "Finding the right assistance can depend on your location and circumstances. These official resources can help you explore schemes and support options.",
    resources: [
      { name: "myScheme", kind: "Government directory", description: "Explore Government of India schemes and check their stated eligibility and application requirements.", action: "Explore myScheme", href: "https://www.myscheme.gov.in/" },
      { name: "Free legal aid", kind: "Legal support", description: "Legal Services Authorities can advise eligible applicants on legal matters, including access to welfare entitlements.", action: "Explore NALSA legal aid", href: "https://nalsa.gov.in/legal-aid/" },
      { name: "Women & Child Development", kind: "Government information", description: "Find official information about government programmes and support services for women.", action: "Visit the Ministry portal", href: "https://spniwcd.wcd.gov.in/" },
      { name: "Nearby support organisations", kind: "Location-based", description: "Search locally for organisations that offer women’s support. Verify services, eligibility and fees before sharing information.", action: "Search on Google Maps", mapQuery: "women support organisation" }
    ]
  },
  mental: {
    title: "Mental & emotional support",
    intro: "You do not have to manage difficult feelings alone. Tele-MANAS is the Government of India’s tele-mental health service; if you cannot connect, seek local care.",
    resources: [
      { name: "Tele-MANAS", kind: "Mental health support · 14416", description: "Call 14416 to reach India’s national Tele-MANAS mental health support service. If unavailable, try local health services or emergency help.", action: "Call 14416", href: "tel:14416" },
      { name: "Tele-MANAS information", kind: "Ministry of Health", description: "Learn more about the national tele-mental health programme from the Ministry of Health and Family Welfare.", action: "Visit Tele-MANAS", href: "https://telemanas.mohfw.gov.in/" },
      { name: "Women’s Helpline", kind: "Women’s support · 181", description: "May connect you with women-focused services where available; arrangements vary by state / UT.", action: "Call 181", href: "tel:181" },
      { name: "Emergency Response Support System", kind: "Emergency · 112", description: "If you or someone else is in immediate danger, call India’s emergency response number.", action: "Call 112", href: "tel:112" }
    ]
  }
};

const categoryButtons = [...document.querySelectorAll(".category-card")];
const finderTitle = document.querySelector("#finder-title");
const finderIntro = document.querySelector("#finder-intro");
const resourceResults = document.querySelector("#resource-results");

function createResourceCard(resource) {
  const card = document.createElement("article");
  card.className = "resource-card";

  const meta = document.createElement("div");
  meta.className = "resource-meta";
  const title = document.createElement("h4");
  title.textContent = resource.name;
  const kind = document.createElement("span");
  kind.className = "resource-kind";
  kind.textContent = resource.kind;
  meta.append(title, kind);

  const description = document.createElement("p");
  description.textContent = resource.description;
  const link = document.createElement("a");
  link.textContent = `${resource.action} ↗`;

  if (resource.mapQuery) {
    link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(resource.mapQuery)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = resource.href;
    if (resource.href.startsWith("https://")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  }

  card.append(meta, description, link);
  return card;
}

function selectCategory(category) {
  const data = resourceData[category];
  if (!data) return;
  categoryButtons.forEach((button) => {
    const selected = button.dataset.category === category;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  finderTitle.textContent = data.title;
  finderIntro.textContent = data.intro;
  resourceResults.replaceChildren(...data.resources.map(createResourceCard));
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => selectCategory(button.dataset.category));
});
selectCategory("safety");

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  primaryNav.classList.toggle("open", !isOpen);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
});

const locationForm = document.querySelector("#location-form");
const locationInput = document.querySelector("#location-input");
const serviceType = document.querySelector("#service-type");
const locationStatus = document.querySelector("#location-status");

function openMapSearch(query) {
  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  locationStatus.textContent = "Opening map search. Use your browser’s Back button to return to SAKHI.";
  window.location.assign(url);
}

locationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const place = locationInput.value.trim();
  if (!place) {
    locationStatus.textContent = "Enter a city, area or PIN code to search nearby services.";
    locationInput.focus();
    return;
  }
  openMapSearch(`${serviceType.value} near ${place}`);
});

document.querySelector("#use-location").addEventListener("click", () => {
  if (!navigator.geolocation) {
    locationStatus.textContent = "This browser does not support location access. Enter a city, area or PIN code instead.";
    return;
  }
  locationStatus.textContent = "Waiting for your permission to use your current location…";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      const query = `${serviceType.value} near ${latitude},${longitude}`;
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
      locationStatus.textContent = "Opening map search. Use your browser’s Back button to return to SAKHI.";
      window.location.assign(url);
    },
    (error) => {
      const messages = {
        1: "Location permission was not granted. Enter a city, area or PIN code instead.",
        2: "Your location could not be determined. Try entering a city, area or PIN code.",
        3: "The location request timed out. Try again or enter a city, area or PIN code."
      };
      locationStatus.textContent = messages[error.code] || "Location is unavailable. Enter a city, area or PIN code instead.";
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
  );
});

document.querySelector("#feedback-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  form.reset();
  document.querySelector("#feedback-status").textContent = "Thank you. Your feedback was not stored or transmitted.";
});
