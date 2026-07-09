import { MenuItem, Testimonial, LocationDetail } from './types';

export const BRAND_FACTS = {
  name: "Wild Sugar Patisserie & Cafe",
  tagline: "Stirred with love",
  chef: "Chef Ajay Ahuja",
  belagaviAddress: "CTS No 1049/B/1/2, Lengade Manor, Khanapur Main Rd, behind Croma, next to Reliance Petrol Pump, Tilakwadi, Belagavi, Karnataka 590011",
  phone: "+91 63623 37299",
  hours: "Open daily until 11 PM",
  rating: 4.3,
  reviewCount: 687,
  services: ["Dine-in", "Takeaway", "No-contact delivery"]
};

// DEMO NOTE: SAMPLE CONTENT — replace prices and details before public launch
export const MENU_ITEMS: MenuItem[] = [
  // Pastries & Cakes
  {
    id: "mousse-triple",
    name: "Triple Layered Chocolate Mousse Cake",
    category: "pastries",
    description: "An elegant, velvet trilogy of dark, milk, and white chocolate mousse layers.",
    price: null,
    tags: ["Signature", "Best Seller"],
    image: "https://images.pexels.com/photos/10538142/pexels-photo-10538142.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE — swap for real owner photography before launch
  },
  {
    id: "mousse-opium",
    name: "Opium Chocolate Mousse Cake",
    category: "pastries",
    description: "Decadently silky dark chocolate mousse finished with a mirror-glaze drape.",
    price: null,
    tags: ["Chef's Special"],
    image: "https://images.pexels.com/photos/12118046/pexels-photo-12118046.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE — swap for real owner photography before launch
  },
  {
    id: "cake-ferrero",
    name: "Ferrero Rocher Cake",
    category: "pastries",
    description: "Roasted hazelnut sponge layered with whipped praline cream and toasted gold foil.",
    price: null,
    image: "https://images.pexels.com/photos/34073604/pexels-photo-34073604.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE — swap for real owner photography before launch
  },
  {
    id: "cake-blueberry",
    name: "Chocolate Blueberry Cake",
    category: "pastries",
    description: "Intense cocoa crumb layered with a tart, wild mountain blueberry reduction.",
    price: null,
    image: "https://images.pexels.com/photos/26053436/pexels-photo-26053436.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE — swap for real owner photography before launch
  },
  {
    id: "cake-sinful",
    name: "Sinful Chocolate Cake",
    category: "pastries",
    description: "The ultimate chocolate luxury: deep fudge cake layered with molten, warm ganache.",
    price: null,
    tags: ["Indulgent"],
    image: "https://images.pexels.com/photos/33312980/pexels-photo-33312980.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE — swap for real owner photography before launch
  },
  {
    id: "cheesecake-artisan",
    name: "Artisan Cheesecakes",
    category: "pastries",
    description: "Slow-baked, rich cream cheese resting on a perfectly caramelized graham cracker base.",
    price: null,
    image: "https://images.pexels.com/photos/31799935/pexels-photo-31799935.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE — swap for real owner photography before launch
  },
  {
    id: "waffles-signature",
    name: "Liege Waffles",
    category: "pastries",
    description: "Crispy, golden-pearl sugar waffles, brushed with butter and lightly dusted with snow sugar.",
    price: null,
    image: "https://images.pexels.com/photos/5848187/pexels-photo-5848187.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE — swap for real owner photography before launch
  },
  {
    id: "chocolate-burger",
    name: "Chocolate Burger",
    category: "pastries",
    description: "A playful, toasted brioche bun cradling a dense, frozen dark chocolate ganache patty.",
    price: null,
    tags: ["Unconventional"],
    image: "https://images.pexels.com/photos/28498172/pexels-photo-28498172.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },

  // Savory
  {
    id: "tandoori-chicken",
    name: "Tandoori Chicken Skewers",
    category: "savory",
    description: "Attentive clay-oven spiced chicken, charred gently and served with cooling mint emulsion.",
    price: null,
    image: "https://images.pexels.com/photos/30682903/pexels-photo-30682903.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "cheese-balls",
    name: "Molten Cheese Balls",
    category: "savory",
    description: "Crisp panko shells holding a warm, rich core of herb-flecked artisanal cheeses.",
    price: null,
    image: "https://images.pexels.com/photos/34692572/pexels-photo-34692572.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "pasta-signature",
    name: "House Pasta",
    category: "savory",
    description: "Freshly hand-tossed pasta coated in a luxurious, creamy velouté with flame-roasted vegetables.",
    price: null,
    image: "https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "burger-classic-veg",
    name: "Classic Veg Gourmet Burger",
    category: "savory",
    description: "Spiced garden patty, melting Swiss cheese, and hand-cut crisp heirloom tomatoes.",
    price: null,
    image: "https://images.pexels.com/photos/7837694/pexels-photo-7837694.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "burger-mexican",
    name: "Mexican Fiesta Burger",
    category: "savory",
    description: "Fiery jalapeño crust, smoky charred salsa, and a velvety layer of fresh avocado.",
    price: null,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=450&fit=crop&q=80" // DEMO STOCK IMAGE
  },
  {
    id: "burger-paneer-makhani",
    name: "Paneer Makhani Burger",
    category: "savory",
    description: "Slab of grilled paneer drenched in our signature butter-masala glaze on brioche.",
    price: null,
    image: "https://images.pexels.com/photos/31109615/pexels-photo-31109615.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "burger-fish",
    name: "Gold Crust Fish Burger",
    category: "savory",
    description: "Crisp cod fillet draped in a tangy, lemon-caper tartar served on toasted bun.",
    price: null,
    image: "https://images.pexels.com/photos/7497224/pexels-photo-7497224.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "burger-jucy-lucy",
    name: "The Jucy Lucy Burger",
    category: "savory",
    description: "Twin grilled patties stuffed with a secret, molten core of cheddar cheese.",
    price: null,
    tags: ["Decadent"],
    image: "https://images.pexels.com/photos/6697455/pexels-photo-6697455.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },

  // Beverages
  {
    id: "tea-amalfi",
    name: "Amalfi Lemon Specialty Tea",
    category: "beverages",
    description: "Vibrant Italian citrus essence steeped with hand-plucked green tea leaves.",
    price: null,
    image: "https://images.pexels.com/photos/21853093/pexels-photo-21853093.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "tea-moroccan",
    name: "Moroccan Mint Specialty Tea",
    category: "beverages",
    description: "Crisp spearmint leaves infused gently in gunpowder green tea with raw honey.",
    price: null,
    image: "https://images.pexels.com/photos/12898335/pexels-photo-12898335.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "tea-chamomile",
    name: "Chamomile Citron Specialty Tea",
    category: "beverages",
    description: "Delicate Egyptian chamomile blossoms rounded with a crisp lemongrass touch.",
    price: null,
    image: "https://images.pexels.com/photos/8257749/pexels-photo-8257749.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "tea-green",
    name: "Pure Green Specialty Tea",
    category: "beverages",
    description: "Muted, vegetal premium green tea leaves for a restorative, clean finish.",
    price: null,
    image: "https://images.pexels.com/photos/8004603/pexels-photo-8004603.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "tea-breakfast",
    name: "English Breakfast Specialty Tea",
    category: "beverages",
    description: "Robust, full-bodied black tea leaves, curated for pairing with warm cream.",
    price: null,
    image: "https://images.pexels.com/photos/33467199/pexels-photo-33467199.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" // DEMO STOCK IMAGE
  },
  {
    id: "coffee-specialty",
    name: "Specialty Ceramic Cup Coffee",
    category: "beverages",
    description: "Slow-roasted espresso pulled meticulously and served in handmade ceramic cups.",
    price: null,
    tags: ["Artisan"],
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=450&fit=crop&q=80" // DEMO STOCK IMAGE
  }
];

// DEMO NOTE: SAMPLE CONTENT — replace before public launch
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    quote: "The cozy rustic Parisian vibe here is unmatched. Sitting with a ceramic cup of coffee feels like a getaway.",
    name: "Aditi Deshpande",
    source: "Verified Google Reviewer",
    rating: 5
  },
  {
    id: "review-2",
    quote: "Their Triple Layered Chocolate Mousse Cake is art. Best cake shop in Belagavi, hands down.",
    name: "Rohan Patil",
    source: "Local Guide",
    rating: 5
  },
  {
    id: "review-3",
    quote: "Attentive, warm service paired with gorgeous displays. Wild Sugar is a Belagavi treasure.",
    name: "Sneha Kulkarni",
    source: "Belagavi Resident",
    rating: 5
  },
  {
    id: "review-4",
    quote: "Specialty tea in ceramic pots, the aroma of fresh waffles—it’s cozy, modern, and incredibly chic.",
    name: "Vikram S.",
    source: "Regular Guest",
    rating: 5
  },
  {
    id: "review-5",
    quote: "The gourmet burgers, especially the Jucy Lucy, are phenomenal. Beautiful space to unwind.",
    name: "Ananya Hegde",
    source: "Food Enthusiast",
    rating: 4
  },
  {
    id: "review-6",
    quote: "Always consistent in quality. I order the Opium Chocolate Mousse for every special occasion.",
    name: "Dr. Sandeep J.",
    source: "Customer of 3 Years",
    rating: 5
  }
];

export const SISTER_BRANCHES: LocationDetail[] = [
  {
    name: "Belagavi — Tilakwadi (Main)",
    address: "CTS No 1049/B/1/2, Lengade Manor, Khanapur Main Rd, behind Croma, Tilakwadi, Belagavi 590011",
    phone: "+91 63623 37299",
    hours: "Daily: 11:00 AM – 11:00 PM"
  },
  {
    name: "Belagavi — Sadashiv Nagar",
    address: "Dr. Ambedkar Road, Sadashiv Nagar, Belagavi, Karnataka",
    hours: "Daily: 11:00 AM – 11:00 PM"
  },
  {
    name: "Pune Outlet",
    address: "Pune, Maharashtra",
    hours: "Daily: 11:00 AM – 11:00 PM"
  },
  {
    name: "Kolhapur Outlet",
    address: "Kolhapur, Maharashtra",
    hours: "Daily: 11:00 AM – 11:00 PM"
  }
];
