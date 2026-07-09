# Wild Sugar Patisserie & Cafe — Image Assets Guide

This guide is your official checklist for dropping real photographs into the `/public/assets/images/` directory. 
The website is pre-configured with a robust error-fallback layer: **if the real WebP file is missing from the disk, it automatically renders a gorgeous cream-and-cocoa vector placeholder detailing the missing filename and dimensions.**

To replace the placeholders, simply export your high-resolution photos from **@wildsugar.cafe Instagram** or **Google Business Profile**, convert them to lightweight `.webp` format, name them exactly as shown below, and place them inside `/public/assets/images/`.

---

## 1. Hero & Branding Assets (Above the Fold)

| Slot / Component | Filename Target | Aspect Ratio | Target Dimensions | Naming & Source Instructions |
| :--- | :--- | :---: | :---: | :--- |
| **Main Hero Showcase** | `hero-signature-cake.webp` | `4:5` | `800 × 1000 px` | Sourced from top signature pastry photos (e.g., Opium or Triple Mousse cake close-up). High fetch priority. |
| **Secondary Hero Floating** | `hero-ceramic-coffee.webp` | `1:1` | `400 × 400 px` | Sourced from cozy aesthetic overhead coffee in ceramic cup. High fetch priority. |

---

## 2. Ambiance & Cafe Lifestyle Assets (Below the Fold)

| Slot / Component | Filename Target | Aspect Ratio | Target Dimensions | Naming & Source Instructions |
| :--- | :--- | :---: | :---: | :--- |
| **Ambiance Block 1 (Interior)** | `ambiance-interior.webp` | `4:5` | `600 × 750 px` | Sourced from cafe interior showing the rustic-meets-modern Parisian vibe (exposed brick, glowing lights). Lazy loaded. |
| **Ambiance Block 2 (Vessels)** | `ambiance-ceramic-tea.webp` | `4:5` | `600 × 750 px` | Sourced from close-up of artisan tea poured elegantly in ceramic cups or tea pots. Lazy loaded. |
| **Ambiance Block 3 (Staff)** | `ambiance-staff-hospitality.webp` | `4:5` | `600 × 750 px` | Sourced from warm, candid moment of staff or chefs (Chef Ajay Ahuja) in action. Lazy loaded. |
| **Reservation Host Cover** | `reservation-host.webp` | `1:1` | `150 × 150 px` | Sourced from circular staff or cafe hostess avatar. Lazy loaded. |

---

## 3. Dynamic Menu Assets

All menu item images should follow the exact pattern: `menu-[item-id].webp`. They are lazy-loaded with a `4:3` aspect ratio and `600 × 450 px` dimensions.

| Item ID | Required Filename | Menu Item Name | Source Suggestion |
| :--- | :--- | :--- | :--- |
| `mousse-triple` | `menu-mousse-triple.webp` | Triple Layered Chocolate Mousse Cake | Close-up of vertical sliced layers showing trilogy. |
| `mousse-opium` | `menu-mousse-opium.webp` | Opium Chocolate Mousse Cake | Mirror-glazed dark chocolate mousse close-up. |
| `cake-ferrero` | `menu-cake-ferrero.webp` | Ferrero Rocher Cake | Decadent cake coated with praline and gold foil. |
| `cake-blueberry` | `menu-cake-blueberry.webp` | Chocolate Blueberry Cake | Cocoa crumb with deep purple blueberry reduction. |
| `cake-sinful` | `menu-cake-sinful.webp` | Sinful Chocolate Cake | Intensely gooey chocolate fudge cake slice. |
| `cheesecake-artisan` | `menu-cheesecake-artisan.webp` | Artisan Cheesecakes | Baked cheesecake with light caramelized top. |
| `waffles-signature` | `menu-waffles-signature.webp` | Liege Waffles | Crisp waffle with buttery sheen and powdered sugar. |
| `chocolate-burger` | `menu-chocolate-burger.webp` | Chocolate Burger | Chocolate patty nestled in sweet Brioche bun. |
| `tandoori-chicken` | `menu-tandoori-chicken.webp` | Tandoori Chicken Skewers | Clay-oven charred savory chicken skewers. |
| `cheese-balls` | `menu-cheese-balls.webp` | Molten Cheese Balls | Crisp golden shell with stringy molten cheese core. |
| `pasta-signature` | `menu-pasta-signature.webp` | House Pasta | Freshly tossed pasta in creamy velouté sauce. |
| `burger-classic-veg` | `menu-burger-classic-veg.webp` | Classic Veg Gourmet Burger | Tall veggie burger with melted cheese and tomatoes. |
| `burger-mexican` | `menu-burger-mexican.webp` | Mexican Fiesta Burger | Fiery jalapeños, red salsa, and avocado layers. |
| `burger-paneer-makhani` | `menu-burger-paneer-makhani.webp` | Paneer Makhani Burger | Paneer slab dripping with rich Makhani gravy. |
| `burger-fish` | `menu-burger-fish.webp` | Gold Crust Fish Burger | Crispy battered cod with tartar sauce on brioche. |
| `burger-jucy-lucy` | `menu-burger-jucy-lucy.webp` | The Jucy Lucy Burger | Twin stacked beef/veg patties with molten cheese center. |
| `tea-amalfi` | `menu-tea-amalfi.webp` | Amalfi Lemon Specialty Tea | Vibrant, sunlit iced or warm lemon tea steep. |
| `tea-moroccan` | `menu-tea-moroccan.webp` | Moroccan Mint Specialty Tea | Mint sprig in hot golden tea with honey droplets. |
| `tea-chamomile` | `menu-tea-chamomile.webp` | Chamomile Citron Specialty Tea | Yellow chamomile blossoms in fine porcelain or glass pot. |
| `tea-green` | `menu-tea-green.webp` | Pure Green Specialty Tea | Clean, restorative green tea steep. |
| `tea-breakfast` | `menu-tea-breakfast.webp` | English Breakfast Specialty Tea | Bold amber tea in white porcelain cup with milk swirl. |
| `coffee-specialty` | `menu-coffee-specialty.webp` | Specialty Ceramic Cup Coffee | Meticulous espresso pull with elegant latte art in a ceramic cup. |

---

## 4. Production Optimization Best Practices

1. **Format**: Save all exported photos as `.webp` for maximum compression. Keep a baseline `.jpg` for legacy fallbacks.
2. **File Size Target**: Keep hero images under **120 KB**, menu/ambiance items under **70 KB**, and avatar items under **15 KB**.
3. **Naming**: Make sure files are named in all lowercase with exact dashes (e.g. `hero-signature-cake.webp`). Any mismatch will cause the system to render the beautiful branded fallback card.
