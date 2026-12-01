/* ============================================================
   KisanBox site settings — EDIT THIS FILE, no rebuild needed.
   ============================================================ */
window.KB_CONFIG = {
  // WhatsApp ordering number: country code + number, digits only.
  // Example: "919876543210". Leave "" until you add your real number.
  whatsapp: "918928183769",

  email: "info@kisanbox.com",

  // Prices in ₹ per option. Leave null to show "Price on WhatsApp".
  // Example: "desi-eggs": { "6 eggs": 90, "12 eggs": 170, "30 eggs (tray)": 400 }
  prices: {
    "desi-eggs":            { "6 eggs": null, "12 eggs": null, "30 eggs (tray)": null },
    "farm-milk":            { "1 litre": null, "2 litres": null },
    "milk-products":        { "Curd": null, "Paneer": null, "Ghee": null },
    "seasonal-vegetables":  { "Small box": null, "Family box": null },
    "jowar":                { "1 kg": null, "5 kg": null },
    "wheat":                { "1 kg": null, "5 kg": null },
    "bajra":                { "1 kg": null, "5 kg": null },
    "rice":                 { "1 kg": null, "5 kg": null },
    "rajma":                { "1 kg": null, "5 kg": null },
    "mango":                { "1 dozen": null, "2 dozen": null },
    "guava":                { "1 kg": null, "2 kg": null },
    "dragon-fruit":         { "2 pieces": null, "4 pieces": null }
  },

  // Delivery areas. Pincode prefixes decide the pincode checker result.
  // "day" is shown on the Delivery Areas page — set it to e.g. "Every Saturday".
  areas: [
    { city: "Satara",      prefixes: ["415"],                  day: "" },
    { city: "Pune",        prefixes: ["411", "412"],           day: "" },
    { city: "Navi Mumbai", prefixes: ["4006", "4007", "4102"], day: "" },
    { city: "Mumbai",      prefixes: ["4000", "4001"],         day: "" }
  ],

  // Farm videos: YouTube IDs ({ id: "dQw4w9WgXcQ", title: "..." }) or video files in the site ({ src: "Farm videos/clip.mp4", title: "..." })
  videos: [
    { src: "Farm videos/Kisanbox.mp4", title: "KisanBox — from the village to your door" },
    { src: "Farm videos/Real Eggs.mp4", title: "Real desi eggs, collected from village households" },
    { src: "Farm videos/Real Milk.mp4", title: "Fresh milk from our village farms" }
  ],

  // Social links — leave "" to hide.
  social: { youtube: "https://www.youtube.com/@kisanboxx", instagram: "https://www.instagram.com/kisan_box", facebook: "" }
};
