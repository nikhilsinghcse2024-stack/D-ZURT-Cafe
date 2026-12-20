// =============================================================================
// D'ZURT Cafe — Single Source of Truth Configuration
// Edit phone, hours, address, links, social URLs, rating, images, and admin here.
// =============================================================================

export const siteConfig = {
  brand: {
    name: "D'ZURT Cafe",
    hindiName: "ड'जर्ट कैफे",
    tagline: "Sip. Savour. Stay.",
    hindiTagline: "स्वाद, सुकून, साथ",
    isPureVeg: true,
    pureVegLabel: "100% Vegetarian",
    pureVegLabelHi: "100% शुद्ध शाकाहारी",
    priceRangeText: "Rs 200-400 per person",
    priceRangeShort: "Rs 200-400",
    taxNote: "Inclusive of all taxes",
    taxNoteHi: "सभी कर शामिल",
  },

  contact: {
    address: "318, Pani Ki Tanki Road, F-Block, Ghatwasan, Kamla Nagar, Agra, Uttar Pradesh 282005",
    shortAddress: "Pani Ki Tanki Road, Kamla Nagar, Agra",
    landmark: "Near Pani Ki Tanki Road, F-Block, Ghatwasan, Kamla Nagar",
    plusCode: "627G+HG Agra, Uttar Pradesh",
    phoneRaw: "079062 47946",
    phoneDisplay: "+91 79062 47946",
    phoneHref: "tel:+917906247946",
    whatsappNumber: "917906247946",
    whatsappDefaultMessage: "Hi D'ZURT Cafe, I'd like to place an order / reserve a table.",
    email: "hello@dzurtcafe.in", // placeholder
  },

  location: {
    lat: 27.2138983,
    lng: 78.0262727,
    mapQuery: "D'ZURT Cafe, Pani Ki Tanki Road, Kamla Nagar, Agra",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=27.2138983,78.0262727",
    embedUrl:
      "https://maps.google.com/maps?q=27.2138983,78.0262727&hl=en&z=16&output=embed",
  },

  reviews: {
    ratingValue: 4.3,
    reviewCount: 389,
    googleReviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=D'ZURT+Cafe+Pani+Ki+Tanki+Road+Kamla+Nagar+Agra",
    writeReviewUrl:
      "https://www.google.com/maps/search/?api=1&query=D'ZURT+Cafe+Pani+Ki+Tanki+Road+Kamla+Nagar+Agra",
  },

  // Weekly opening hours in Asia/Kolkata (IST)
  // Format: 24-hour "HH:MM"
  hours: {
    timezone: "Asia/Kolkata",
    summary: "All 7 days, 11:45 AM - 10:30 PM",
    schemaOpeningHours: "Mo-Su 11:45-22:30",
    schedule: {
      monday: { label: "Monday", labelHi: "सोमवार", open: "11:45", close: "22:30", closed: false },
      tuesday: { label: "Tuesday", labelHi: "मंगलवार", open: "11:45", close: "22:30", closed: false },
      wednesday: { label: "Wednesday", labelHi: "बुधवार", open: "11:45", close: "22:30", closed: false },
      thursday: { label: "Thursday", labelHi: "गुरुवार", open: "11:45", close: "22:30", closed: false },
      friday: { label: "Friday", labelHi: "शुक्रवार", open: "11:45", close: "22:30", closed: false },
      saturday: { label: "Saturday", labelHi: "शनिवार", open: "11:45", close: "22:30", closed: false },
      sunday: { label: "Sunday", labelHi: "रविवार", open: "11:45", close: "22:30", closed: false },
    },
  },

  // Facilities — edit freely (do NOT add "ample parking" or "spacious seating")
  facilities: [
    { id: "dine-in", label: "Dine-in", labelHi: "डाइन-इन" },
    { id: "takeaway", label: "Takeaway", labelHi: "टेकअवे" },
    { id: "delivery", label: "No-contact delivery", labelHi: "नो-कॉन्टैक्ट डिलीवरी" },
    { id: "kid-friendly", label: "Kid-friendly", labelHi: "किड-फ्रेंडली" },
    { id: "wheelchair", label: "Wheelchair accessible", labelHi: "व्हीलचेयर एक्सेसिबल" },
  ],

  // External online ordering links (leave empty to hide buttons)
  orderLinks: {
    orderOnlineUrl: "", // General ordering URL — hidden when empty
    zomatoUrl: "", // e.g. "https://www.zomato.com/agra/..."
    swiggyUrl: "", // e.g. "https://www.swiggy.com/restaurants/..."
  },

  // Social links — each icon stays hidden while its URL is empty
  social: {
    instagram: "", // e.g. "https://instagram.com/dzurtcafe"
    facebook: "", // e.g. "https://facebook.com/dzurtcafe"
    youtube: "", // e.g. "https://youtube.com/@dzurtcafe"
  },

  // Editable counter stats (placeholders — update with your actual milestones)
  counters: [
    { value: 12000, suffix: "+", label: "Happy guests served", labelHi: "खुश मेहमान" },
    { value: 170, suffix: "+", label: "Pure veg menu items", labelHi: "शुद्ध शाकाहारी व्यंजन" },
    { value: 4.3, suffix: "★", label: "Google rating (389 reviews)", labelHi: "गूगल रेटिंग", decimals: 1 },
    { value: 7, suffix: " days", label: "Open every week", labelHi: "हर रोज़ खुला" },
  ],

  // Admin panel password (client-side localStorage CMS)
  adminPassword: "Admin@09",

  // Generated local photography assets (replace with your own photos in /public/images if desired)
  images: {
    hero: "/src/assets/images/hero_dzurt_cafe_1797782619130.jpg",
    pasta: "/src/assets/images/signature_pasta_spread_1797782618776.jpg",
    hotChocolate: "/src/assets/images/signature_hot_chocolate_1797782617797.jpg",
    momos: "/src/assets/images/signature_momos_platter_1797782619532.jpg",
    shakesWaffles: "/src/assets/images/signature_shakes_waffles_1797782619309.jpg",
    ambience: "/src/assets/images/cafe_ambience_corner_1797782620298.jpg",
  },
};
