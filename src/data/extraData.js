// =============================================================================
// D'ZURT Cafe — Offers, Events, Gallery, Journal Articles, FAQs, Quiz & Copy
// Offers, combos & event packages are editable placeholders built with real menu items.
// =============================================================================

import { siteConfig } from "./siteConfig";
const IMG = siteConfig.images;

export const moods = [
  {
    id: "caffeine",
    title: "Need a caffeine kick",
    titleHi: "कॉफ़ी की तलब",
    subtitle: "Hot brews, hot chocolate & chilled cold coffees",
    categories: ["coffee"],
  },
  {
    id: "sweet",
    title: "Something sweet",
    titleHi: "कुछ मीठा हो जाए",
    subtitle: "Warm brownies, waffles & decadent thick shakes",
    categories: ["brownie-town", "waffle-station", "thick-shakes", "shakes"],
  },
  {
    id: "light",
    title: "Light bite",
    titleHi: "हल्का-फुल्का नाश्ता",
    subtitle: "Crisp salads, soups, garlic toast & starters",
    categories: ["salads", "soups", "garlic-bread", "nachos"],
  },
  {
    id: "hearty",
    title: "Hearty meal",
    titleHi: "पेट भर खाना",
    subtitle: "Baked pasta, lasagna, pizzas & rice bowls",
    categories: ["pasta", "lasagna", "pizza", "rice"],
  },
  {
    id: "share",
    title: "Share with friends",
    titleHi: "दोस्तों के साथ शेयर करें",
    subtitle: "Momos, fries, nachos & Chinese platters",
    categories: ["momos", "fries", "chinese", "indian-starters", "nachos"],
  },
];

export const offersData = {
  offerOfTheDay: {
    title: "Evening Hot Cocoa Pairing",
    description: "Pair Hot Drinking Chocolate with a Classic Brownie for a cosy evening treat.",
    priceNote: "Combo placeholder: Rs 199 (regularly Rs 219, inclusive of all taxes)",
    itemIds: ["cf-2", "bt-1"],
  },
  combos: [
    {
      id: "combo-1",
      name: "Friends Sharing Trio",
      itemsText: "Cheese Corn Pizza + Tandoori Gravy Momos (Veg) + Mint Mojito",
      regularTotal: 510,
      comboPrice: 469,
      note: "Placeholder combo — edit in src/data/extraData.js",
    },
    {
      id: "combo-2",
      name: "Pasta & Sip Date",
      itemsText: "White Sauce Pasta (Basic) + Classic Hot Coffee + Classic Brownie",
      regularTotal: 419,
      comboPrice: 379,
      note: "Placeholder combo — edit in src/data/extraData.js",
    },
    {
      id: "combo-3",
      name: "Student Bite Bundle",
      itemsText: "Aloo Tikki Burger + Salted Fries + Cold Coffee",
      regularTotal: 380,
      comboPrice: 349,
      note: "Placeholder combo — edit in src/data/extraData.js",
    },
  ],
  perks: [
    {
      id: "student",
      title: "Student Treat",
      detail: "Flat 10% off on dine-in orders above Rs 400 with a valid student ID (placeholder offer).",
      timing: "Mon - Thu, 11:45 AM - 4:30 PM",
    },
    {
      id: "happy-hour",
      title: "Happy Sip Hours",
      detail: "Special pricing on selected mojitos, coolers & iced teas (placeholder offer).",
      timing: "Weekdays, 2:00 PM - 5:00 PM",
    },
  ],
  festive: {
    title: "Winter Warmth Celebration",
    subtitle: "Seasonal hot chocolate & brownie nights at Kamla Nagar.",
    // Target date 14 days rolling fallback calculated in component if past
    endsLabel: "Limited-time cafe celebration",
  },
};

export const eventPackages = [
  {
    id: "birthday",
    title: "Birthday Bash",
    subtitle: "Cosy corner setup for birthdays & milestone nights",
    guestRange: "4 to 14 guests",
    startingPrice: "Rs 1,999 onwards",
    includes: [
      "Reserved cosy table arrangement",
      "Simple table decor & welcome setup",
      "Cake cutting assistance (cake optional)",
      "Curated pure veg snack & drink platter",
    ],
    note: "Placeholder package — customised via WhatsApp",
  },
  {
    id: "anniversary",
    title: "Anniversary & Date Night",
    subtitle: "Warm candlelight vibes, pasta, brownies & shakes",
    guestRange: "2 to 6 guests",
    startingPrice: "Rs 1,299 onwards",
    includes: [
      "Preferred quiet corner seating",
      "Minimal floral & warm light table accent",
      "Choice of two pastas or pizzas + desserts",
      "Custom celebration note on table",
    ],
    note: "Placeholder package — customised via WhatsApp",
  },
  {
    id: "kitty",
    title: "Kitty Party & Friends Meetup",
    subtitle: "Easy group platters with momos, nachos, fries & coolers",
    guestRange: "6 to 18 guests",
    startingPrice: "Rs 2,999 onwards",
    includes: [
      "Shared starters, pasta & mocktail round",
      "Flexible per-head pure vegetarian menu",
      "Dedicated service for your group",
      "Easy bill splitting support",
    ],
    note: "Placeholder package — customised via WhatsApp",
  },
  {
    id: "corporate",
    title: "Small Team Meet",
    subtitle: "Casual coffee catch-ups & team snack spreads",
    guestRange: "6 to 15 guests",
    startingPrice: "Rs 2,499 onwards",
    includes: [
      "Coffee, hot chocolate & iced tea rounds",
      "Assorted sandwiches, garlic toast & snacks",
      "Pre-ordered takeaway or dine-in service",
      "Quiet weekday slot availability",
    ],
    note: "Placeholder package — customised via WhatsApp",
  },
];

export const galleryItems = [
  { id: "g1", category: "Ambience", title: "Golden hour cafe table", image: IMG.hero, tall: true },
  { id: "g2", category: "Food", title: "Creamy White Sauce & Baked Tandoori Pasta", image: IMG.pasta, tall: false },
  { id: "g3", category: "Desserts", title: "Hot Drinking Chocolate & Classic Brownie", image: IMG.hotChocolate, tall: false },
  { id: "g4", category: "Food", title: "Tandoori Gravy & Kurkure Momos platter", image: IMG.momos, tall: true },
  { id: "g5", category: "Drinks", title: "Thick Shake & Belgian Chocolate Waffle", image: IMG.shakesWaffles, tall: false },
  { id: "g6", category: "Ambience", title: "Cosy seating corner at Kamla Nagar", image: IMG.ambience, tall: false },
  { id: "g7", category: "Events", title: "Warm celebration setup for small groups", image: IMG.ambience, tall: true },
  { id: "g8", category: "Desserts", title: "Freshly pressed waffles & cocoa drizzle", image: IMG.shakesWaffles, tall: false },
];

export const journalArticles = [
  {
    slug: "best-pure-veg-cafe-in-agra-for-friends",
    title: "Best Pure Veg Cafe in Agra for Friends & Weekend Catch-Ups",
    category: "Cafe Guide",
    readTime: "4 min read",
    date: "December 2026",
    image: IMG.ambience,
    excerpt:
      "Looking for a cosy, budget-friendly pure vegetarian hangout in Kamla Nagar? Here is what makes D'ZURT Cafe an easy favourite for groups, couples, and families.",
    content: [
      "Finding a place in Agra where everyone in the group can order freely—without worrying about veg vs non-veg kitchens—makes weekend plans much easier. At D'ZURT Cafe on Pani Ki Tanki Road in Kamla Nagar, the entire menu is 100% vegetarian.",
      "With an average spend of Rs 200-400 per person (inclusive of all taxes), friends can comfortably order a mix of shareable plates: Mexican Nachos Chaat, Tandoori Gravy Momos, Kurkure Momos, Cheese Corn Pizza, and Honey Chilli Potato.",
      "The ambience leans warm and unhurried—wooden tables, soft lighting, and comfortable seating that works equally well for a quick after-college coffee or a relaxed dinner catch-up.",
      "Since seating is limited, we recommend reserving ahead on weekends or calling +91 79062 47946 before dropping by with a larger group.",
    ],
  },
  {
    slug: "best-pasta-and-hot-chocolate-in-kamla-nagar",
    title: "Best Pasta and Hot Chocolate to Try in Kamla Nagar",
    category: "Menu Spotlight",
    readTime: "3 min read",
    date: "November 2026",
    image: IMG.pasta,
    excerpt:
      "From creamy White Sauce Pasta and fiery Baked Tandoori Pasta to our velvety Hot Drinking Chocolate—here is your tasting order guide.",
    content: [
      "Among guests who visit D'ZURT Cafe, two pairings come up again and again in Google reviews: creamy pasta and thick hot drinking chocolate.",
      "Start with White Sauce Pasta (Basic Rs 220 / Exotic Rs 250) if you enjoy silky, well-seasoned comfort, or go for Baked Tandoori Pasta (Basic Rs 240 / Exotic Rs 270) when you want a gentle smoky kick under a golden cheese crust.",
      "If you love a sweet finish—or just want a cosy evening cup—Hot Drinking Chocolate (Rs 119) paired with our Classic Brownie (Rs 100) is the signature Kamla Nagar ritual.",
      "Every listed price is inclusive of all taxes, with zero surprise GST added to your bill.",
    ],
  },
  {
    slug: "how-to-plan-a-birthday-at-a-cafe",
    title: "How to Plan a Cosy Birthday Celebration at a Cafe in Agra",
    category: "Celebrations",
    readTime: "4 min read",
    date: "October 2026",
    image: IMG.hotChocolate,
    excerpt:
      "A simple checklist for hosting an intimate birthday, anniversary, or surprise cake-cutting evening at D'ZURT Cafe.",
    content: [
      "Intimate cafe birthdays are warmer, easier to organise, and far more memorable than loud banquet dinners. Start by choosing your time slot—we are open all 7 days from 11:45 AM to 10:30 PM, and weekday evenings are wonderfully relaxed.",
      "Because seating is limited, book at least 2-3 days in advance for Friday, Saturday, or Sunday evenings so we can hold a cosy corner together for your group.",
      "Pick a mix of easy shareables so guests can nibble while catching up: Kurkure Momos, Cheese Baked Nachos, Loaded Fries, Baked Tandoori Pasta, and a round of KitKat Shakes or Mint Mojitos.",
      "Reach out on WhatsApp with your date, guest count, and any cake or minimal decor request, and our team will help plan the table smoothly.",
    ],
  },
];

export const faqItems = [
  {
    q: "Is the entire menu at D'ZURT Cafe 100% vegetarian?",
    a: "Yes. D'ZURT Cafe is a 100% pure vegetarian cafe. Every single burger, pizza, pasta, momo, starter, dessert, and beverage on our menu is vegetarian.",
  },
  {
    q: "Are your menu prices inclusive of taxes?",
    a: "Yes! Every price listed on our menu and in your cart is inclusive of all taxes. We do not add GST on top of the listed price.",
  },
  {
    q: "Which areas do you offer no-contact delivery to?",
    a: "We offer takeaway and no-contact delivery around Kamla Nagar, Ghatwasan, and nearby parts of Agra. Send your address on WhatsApp when placing an order and our team will confirm delivery availability and ETA.",
  },
  {
    q: "Do I need to reserve a table in advance?",
    a: "Walk-ins are always welcome, though seating is limited—so we recommend reserving ahead on weekends or for birthday/group tables.",
  },
  {
    q: "Is parking available near the cafe?",
    a: "Street parking is available nearby; it can get busy at peak hours.",
  },
  {
    q: "Do you arrange birthday setups and cakes?",
    a: "Yes, we host intimate birthdays, anniversaries, kitty parties, and small team meets. Send us an enquiry on WhatsApp with your date and guest count to discuss simple decor and cake arrangements.",
  },
  {
    q: "What payment modes do you accept?",
    a: "For dine-in, takeaway, and delivery (pay on pickup/delivery), we accept UPI, cards, and cash.",
  },
  {
    q: "How long does takeaway take?",
    a: "Most takeaway orders are prepared in 15 to 25 minutes depending on order size and peak evening rush. You can pre-order on WhatsApp to skip the wait.",
  },
  {
    q: "Can I ask about allergens or customise spice levels?",
    a: "Yes! Please mention allergies (dairy, nuts, gluten, etc.) or spice preferences in the item notes when ordering, and also confirm directly with our staff before preparation.",
  },
  {
    q: "How does the Pizza Cheese Burst add-on work?",
    a: "Every pizza on the menu can be upgraded to Cheese Burst for an extra Rs 70. Simply open the pizza item card and tick the Cheese Burst option before adding to your order.",
  },
];

export const quizQuestions = [
  {
    id: "mood",
    question: "What are you in the mood for right now?",
    options: [
      { value: "cosy", label: "Something warm & cosy" },
      { value: "fresh", label: "Chilled & refreshing" },
      { value: "share", label: "Crispy bites to share" },
      { value: "sweet", label: "Pure chocolate indulgence" },
    ],
  },
  {
    id: "hunger",
    question: "How hungry are you?",
    options: [
      { value: "sip", label: "Just a sip & nibble" },
      { value: "light", label: "A light snack" },
      { value: "full", label: "A full comforting meal" },
    ],
  },
  {
    id: "budget",
    question: "What is your comfortable spend?",
    options: [
      { value: "under160", label: "Under Rs 160" },
      { value: "mid", label: "Rs 160 - Rs 220" },
      { value: "treat", label: "Treat myself (Rs 200+)" },
    ],
  },
  {
    id: "spice",
    question: "Do you like it spicy?",
    options: [
      { value: "spicy", label: "Yes, bring the spice!" },
      { value: "mild", label: "Creamy, mild or sweet" },
    ],
  },
];

export const translations = {
  en: {
    announcement: "100% Vegetarian  |  Dine-in  |  Takeaway  |  Order online",
    nav: {
      home: "Home",
      menu: "Menu",
      order: "Order",
      reserve: "Reserve",
      offers: "Offers",
      gallery: "Gallery",
      events: "Events",
      reviews: "Reviews",
      contact: "Contact",
    },
    cta: {
      viewMenu: "View Menu",
      reserveTable: "Reserve a Table",
      orderOnline: "Order Online",
      whatsappOrder: "Order via WhatsApp",
      getDirections: "Get Directions",
    },
    hero: {
      eyebrow: "Kamla Nagar, Agra · 100% Pure Vegetarian",
      title: "Sip. Savour. Stay.",
      subtitle:
        "Warm boutique comfort food, velvety hot chocolate, creamy pasta, smoky momos, waffles, and indulgent shakes — crafted pure vegetarian at Pani Ki Tanki Road.",
    },
  },
  hi: {
    announcement: "100% शुद्ध शाकाहारी  |  डाइन-इन  |  टेकअवे  |  ऑनलाइन ऑर्डर",
    nav: {
      home: "होम",
      menu: "मेन्यू",
      order: "ऑर्डर",
      reserve: "बुकिंग",
      offers: "ऑफ़र्स",
      gallery: "गैलरी",
      events: "इवेंट्स",
      reviews: "रिव्यूज़",
      contact: "संपर्क",
    },
    cta: {
      viewMenu: "मेन्यू देखें",
      reserveTable: "टेबल बुक करें",
      orderOnline: "ऑनलाइन ऑर्डर",
      whatsappOrder: "व्हाट्सएप पर ऑर्डर",
      getDirections: "रास्ता देखें",
    },
    hero: {
      eyebrow: "कमला नगर, आगरा · 100% शुद्ध शाकाहारी",
      title: "स्वाद, सुकून, साथ।",
      subtitle:
        "गरमागरम हॉट चॉकलेट, क्रीमी पास्ता, तंदूरी मोमोज़, वॉफ़ल्स और थिक शेक्स — पानी की टंकी रोड पर एक प्यारा शुद्ध शाकाहारी कैफे।",
    },
  },
};
