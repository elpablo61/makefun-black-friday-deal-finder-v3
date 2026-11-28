// The deals: most prices were read on the store's own product page on
// Friday 28 Nov 2026 (08:19-08:36 WIB), after the competition opened
// 27 Nov 00:42 UTC. Two exceptions, stated plainly: Amazon blocks direct
// reads (HTTP 403), so the four Amazon prices were verified on Fri 28 Nov
// 2026 (~08:57 WIB) against Black Friday roundups dated 27 Nov that name
// Amazon and show the same prices live — each Amazon deal's `note` names
// its source. Walmart pages show a bot-check on fetch, so Walmart prices
// come from roundups naming Walmart the same way. price = sale price,
// usual = the store's own usual price. `checked` is the time the price was
// read or verified. `signal: "launch"` marks a price that is only a return
// to the launch price, not a new discount. `note` carries the honest caveat
// for that deal; `also` compares the same product at other stores.

export const CHECKED_DAY = 'Fri 28 Nov 2026';

export const DEALS = [
  { id: 1, name: 'Hisense 98" QD5 Hi-QLED 4K Fire TV (2026)', store: 'Best Buy', cat: 'TVs', price: 799.99, usual: 2499.99, url: 'https://www.bestbuy.com/site/6685580.p?skuId=6685580', checked: '08:30 WIB' },
  { id: 2, name: 'LG 65" C6 OLED evo 4K TV', store: 'Best Buy', cat: 'TVs', price: 1399.99, usual: 2699.99, url: 'https://www.bestbuy.com/site/6673112.p?skuId=6673112', checked: '08:30 WIB' },
  { id: 3, name: 'Apple iPhone Air 256GB, unlocked', store: 'Best Buy', cat: 'Phones', price: 799.99, usual: 1099.99, url: 'https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2', checked: '08:30 WIB' },
  { id: 4, name: 'Sony WH-1000XM5 Noise Cancelling Headphones', store: 'Best Buy', cat: 'Audio', price: 169.99, usual: 398, url: 'https://www.bestbuy.com/site/6505727.p?skuId=6505727', checked: '08:30 WIB' },
  { id: 5, name: 'HP OmniBook 5 14" 2K OLED Laptop (Core 5, 8GB, 256GB)', store: 'Best Buy', cat: 'Laptops & Tablets', price: 449.99, usual: 799.99, url: 'https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110', checked: '08:30 WIB' },
  { id: 6, name: 'bella PRO SmartCrisp 8-qt Touchscreen Air Fryer', store: 'Best Buy', cat: 'Home & Kitchen', price: 49.99, usual: 129.99, url: 'https://www.bestbuy.com/product/bella-pro-smartcrisp-8-qt-touchscreen-air-fryer-stainless-steel/J3P5RSSWRR', checked: '08:30 WIB' },
  { id: 7, name: 'Ninja 14-in-1 PossibleCooker PRO 8.5-qt Multi-Cooker', store: 'Best Buy', cat: 'Home & Kitchen', price: 99.99, usual: 199.99, url: 'https://www.bestbuy.com/product/ninja-14-in-1-possiblecooker-pro-8-5-qt-multi-cooker-with-slow-cooker-dutch-oven-steamer-more-stone-purple/JXJVXL85GQ', checked: '08:30 WIB', note: 'Best Buy’s page showed “Unavailable” in one spot while its own data said InStock — confirm stock at checkout.' },
  { id: 8, name: 'KitchenAid 5.5-qt Bowl-Lift Stand Mixer, Empire Red', store: 'Best Buy', cat: 'Home & Kitchen', price: 299.99, usual: 499.99, url: 'https://www.bestbuy.com/product/kitchenaid-5-5-quart-bowl-lift-stand-mixer-empire-red/J3KHVGJX9H', checked: '08:30 WIB' },
  { id: 9, name: 'TCL 65" S4CF 4K Fire TV (2026)', store: 'Best Buy', cat: 'TVs', price: 229.99, usual: 469.99, url: 'https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP', checked: '08:30 WIB' },
  { id: 10, name: 'BISSELL Little Green Mini Cordless Carpet Cleaner', store: 'Best Buy', cat: 'Home & Kitchen', price: 69.99, usual: 129.99, url: 'https://www.bestbuy.com/product/bissell-little-green-mini-cordless-tea-with-black-accents/J7JZ6T5KJ8', checked: '08:30 WIB' },
  { id: 11, name: 'Lenovo IdeaPad Slim 3i 15.6" Laptop (N150, 8GB, 128GB)', store: 'Best Buy', cat: 'Laptops & Tablets', price: 249.99, usual: 399.99, url: 'https://www.bestbuy.com/product/lenovo-ideapad-slim-3i-15-6-full-hd-laptop-intel-processor-n150-2024-8gb-memory-128gb-storage-abyss-blue/JJGH3RG86C', checked: '08:30 WIB' },
  { id: 12, name: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Best Buy', cat: 'Gaming', price: 499.99, usual: 549.99, url: 'https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7H7ZYG559/sku/6689812', checked: '08:30 WIB', signal: 'launch', note: 'Back to launch price: this bundle cost $499.99 at launch in June 2025 — the $549.99 tag came from a September hike, so this is a return to launch, not a new low.', also: 'Also $499 at Walmart · $499.99 at Target · console-only $469 at Woot' },
  { id: 13, name: 'Logitech MX Master 3S Wireless Mouse', store: 'Best Buy', cat: 'Accessories', price: 75.99, usual: 99.99, url: 'https://www.bestbuy.com/product/logitech-mx-master-3s-bluetooth-edition-performance-wireless-optical-mouse-with-ultra-fast-scrolling-and-quiet-clicks-wireless-black/J7H7ZYG559', checked: '08:30 WIB' },
  { id: 14, name: 'Apple Mac mini, M4 chip, 16GB / 256GB', store: 'Best Buy', cat: 'Laptops & Tablets', price: 649, usual: 799, url: 'https://www.bestbuy.com/product/apple-mac-mini-desktop-m4-chip-built-for-apple-intelligence-16gb-memory-256gb-ssd-silver/JJGCQXH2S4', checked: '08:30 WIB' },
  { id: 15, name: 'Apple AirPods Pro 3', store: 'Best Buy', cat: 'Audio', price: 149.99, usual: 249.99, url: 'https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F', checked: '08:30 WIB', also: 'Also $149 at Walmart and Amazon · $149.99 at Target' },
  { id: 16, name: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Walmart', cat: 'Gaming', price: 499, usual: 549.99, url: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029', checked: '08:30 WIB', signal: 'launch', note: 'Back to launch price: this bundle cost $499.99 at launch in June 2025 — the $549.99 tag came from a September hike, so this is a return to launch, not a new low.', also: 'Also $499.99 at Best Buy and Target · console-only $469 at Woot' },
  { id: 17, name: 'Apple AirPods Pro 3', store: 'Walmart', cat: 'Audio', price: 149, usual: 249, url: 'https://mttswdr.co/walmart-airpods-pro-3', checked: '08:30 WIB', also: 'Also $149.99 at Best Buy and Target · $149 at Amazon' },
  { id: 18, name: 'Meta Quest 3S 128GB VR Headset', store: 'Walmart', cat: 'Gaming', price: 297, usual: 349.99, url: 'https://www.walmart.com/ip/17134772732', checked: '08:30 WIB' },
  { id: 19, name: 'PS5 DualSense Wireless Controller', store: 'Walmart', cat: 'Gaming', price: 54, usual: 74.99, url: 'https://www.walmart.com/ip/18248000428', checked: '08:30 WIB', also: 'Also $54.99 at Target' },
  { id: 20, name: 'onn 43" 1080p Smart TV', store: 'Walmart', cat: 'TVs', price: 89, usual: 178, url: 'https://www.walmart.com/ip/20232568012', checked: '08:30 WIB' },
  { id: 21, name: 'Apple iPad (A16) 11" Wi-Fi', store: 'Target', cat: 'Laptops & Tablets', price: 379.99, usual: 449.99, url: 'https://www.target.com/p/apple-ipad-a16-10-9-inch-wi-fi-2025-11th-generation/-/A-94651515', checked: '08:30 WIB' },
  { id: 22, name: 'Apple MacBook Neo (A18 Pro, 2026) 256GB', store: 'Target', cat: 'Laptops & Tablets', price: 649.99, usual: 699.99, url: 'https://www.target.com/p/apple-macbook-neo-a18-pro-2026-laptop/-/A-95288385', checked: '08:30 WIB', note: 'Amazon had this at $599.99 on 27 Nov — Target’s $649.99 is the price we could link to.' },
  { id: 23, name: 'Apple AirPods Pro 3', store: 'Target', cat: 'Audio', price: 149.99, usual: 249.99, url: 'https://mttswdr.co/target-airpods-pro-3-deal', checked: '08:30 WIB', also: 'Also $149.99 at Best Buy · $149 at Walmart and Amazon' },
  { id: 24, name: 'Apple Watch Series 12', store: 'Target', cat: 'Wearables', price: 299.99, usual: 399.99, url: 'https://www.target.com/p/apple-watch-series-12/-/A-1013556561', checked: '08:30 WIB' },
  { id: 25, name: 'PS5 DualSense Wireless Controller', store: 'Target', cat: 'Gaming', price: 54.99, usual: 74.99, url: 'https://www.target.com/p/dualsense-wireless-controller-for-playstation-5/-/A-83377785', checked: '08:30 WIB', also: 'Also $54 at Walmart' },
  { id: 26, name: 'Apple Watch SE 3', store: 'Target', cat: 'Wearables', price: 179.99, usual: 249.99, url: 'https://www.target.com/p/apple-watch-se-3/-/A-94966464', checked: '08:30 WIB' },
  { id: 27, name: 'Apple Watch Series 11', store: 'Target', cat: 'Wearables', price: 259.99, usual: 399.99, url: 'https://www.target.com/p/apple-watch-series-11/-/A-94966472', checked: '08:30 WIB' },
  { id: 28, name: 'Apple AirTag (2nd generation), 1-pack', store: 'Target', cat: 'Wearables', price: 18.99, usual: 29.99, url: 'https://www.target.com/p/apple-airtag-2nd-generation/-/A-95228359', checked: '08:30 WIB' },
  { id: 29, name: 'Apple AirPods Max 2', store: 'Target', cat: 'Audio', price: 429.99, usual: 549.99, url: 'https://www.target.com/p/apple-airpods-max-2/-/A-1010453160', checked: '08:30 WIB' },
  { id: 30, name: 'Apple iPad mini (A17 Pro) Wi-Fi (2024)', store: 'Target', cat: 'Laptops & Tablets', price: 499.99, usual: 599.99, url: 'https://www.target.com/p/apple-ipad-mini-a17-pro-wi-fi-2024/-/A-94152198', checked: '08:30 WIB' },
  { id: 31, name: 'Apple iPad Air (M4) Wi-Fi', store: 'Target', cat: 'Laptops & Tablets', price: 649.99, usual: 749.99, url: 'https://www.target.com/p/apple-ipad-air-m4-wi-fi/-/A-95285678', checked: '08:30 WIB' },
  { id: 32, name: 'Apple iPad Pro (M5) Wi-Fi', store: 'Target', cat: 'Laptops & Tablets', price: 1099.99, usual: 1199.99, url: 'https://www.target.com/p/apple-ipad-pro-m5-wi-fi-with-standard-glass/-/A-95022708', checked: '08:30 WIB' },
  { id: 33, name: 'Amazon Kindle 6" e-Reader (2024)', store: 'Target', cat: 'Laptops & Tablets', price: 119.99, usual: 149.99, url: 'https://www.target.com/p/amazon-kindle-6-34-e-reader-2024-black/-/A-91563144', checked: '08:30 WIB' },
  { id: 34, name: 'DualSense Edge Wireless Controller for PS5', store: 'Target', cat: 'Gaming', price: 169.99, usual: 199.99, url: 'https://www.target.com/p/dualsense-edge-wireless-controller-for-playstation-5/-/A-94894749', checked: '08:30 WIB' },
  { id: 35, name: 'Logitech G29 Driving Force Racing Wheel + Pedals', store: 'Target', cat: 'Gaming', price: 199.99, usual: 299.99, url: 'https://www.target.com/p/logitech-g29-driving-force-racing-wheel-and-pedals-for-playstation-4-5-pc/-/A-86542996', checked: '08:30 WIB' },
  { id: 36, name: 'Xbox Series X|S Wireless Controller', store: 'Target', cat: 'Gaming', price: 42.99, usual: 48.99, url: 'https://www.target.com/p/xbox-series-x-s-wireless-controller/-/A-81874852', checked: '08:30 WIB' },
  { id: 37, name: 'Backbone One PlayStation Edition (USB-C) Gen 2', store: 'Target', cat: 'Gaming', price: 59.99, usual: 99.99, url: 'https://www.target.com/p/backbone-one-mobile-gaming-controller-for-android-playstation-edition-white-usb-c/-/A-88863721', checked: '08:30 WIB' },
  { id: 38, name: 'PowerA Nintendo Switch 2 Advantage Wireless Controller', store: 'Target', cat: 'Gaming', price: 51.99, usual: 59.99, url: 'https://www.target.com/p/powera-nintendo-switch-2-advantage-wireless-controller-black/-/A-95001191', checked: '08:30 WIB' },
  { id: 39, name: 'Hogwarts Legacy — PlayStation 5', store: 'Target', cat: 'Gaming', price: 19.99, usual: 28.49, url: 'https://www.target.com/p/hogwarts-legacy-playstation-5/-/A-86267033', checked: '08:30 WIB' },
  { id: 40, name: 'Call of Duty: Modern Warfare 4 — PlayStation 5', store: 'Target', cat: 'Gaming', price: 59.99, usual: 69.99, url: 'https://www.target.com/p/call-of-duty-modern-warfare-4-playstation-5/-/A-1011824175', checked: '08:30 WIB' },
  { id: 41, name: 'Garmin vivoactive 5 Smartwatch', store: 'Target', cat: 'Wearables', price: 169.99, usual: 249.99, url: 'https://www.target.com/p/garmin-vivoactive-5/-/A-93796317', checked: '08:30 WIB' },
  { id: 42, name: 'Apple iPad mini Wi-Fi (A20 Pro) 128GB', store: 'Target', cat: 'Laptops & Tablets', price: 669.99, usual: 699.99, url: 'https://www.target.com/p/apple-ipad-mini-wi-fi-a20-pro/-/A-1014861580', checked: '08:30 WIB' },
  { id: 43, name: 'OtterBox iPad (A16) Defender Series Case', store: 'Target', cat: 'Accessories', price: 66.49, usual: 94.99, url: 'https://www.target.com/p/otterbox-defender-pro-series-for-ipad-10th-generation-baja-beach/-/A-87206004', checked: '08:30 WIB' },
  { id: 44, name: 'Apple Pencil (USB-C)', store: 'Target', cat: 'Accessories', price: 69.99, usual: 79.99, url: 'https://www.target.com/p/apple-pencil-usb-c/-/A-89564384', checked: '08:30 WIB' },
  { id: 45, name: 'Apple Magic Keyboard Folio for iPad (A16)', store: 'Target', cat: 'Accessories', price: 199.99, usual: 249.99, url: 'https://www.target.com/p/apple-magic-keyboard-folio-for-ipad-10th-generation/-/A-85963493', checked: '08:30 WIB' },
  { id: 46, name: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Target', cat: 'Gaming', price: 499.99, usual: 549.99, url: 'https://www.target.com/p/nintendo-switch-2-mario-kart-world-bundle/-/A-1013129025', checked: '08:30 WIB', signal: 'launch', note: 'Back to launch price: this bundle cost $499.99 at launch in June 2025 — the $549.99 tag came from a September hike, so this is a return to launch, not a new low.', also: 'Also $499.99 at Best Buy · $499 at Walmart' },
  { id: 47, name: "LEGO Star Wars SMART Play: Luke's Landspeeder Set 75420", store: 'Target', cat: 'Toys & LEGO', price: 22.74, usual: 33.99, url: 'https://www.target.com/p/lego-star-wars-smart-play-luke-8217-s-landspeeder-set-75420/-/A-94756883', checked: '08:36 WIB' },
  { id: 48, name: 'LEGO Star Wars The Mandalorian Helmet 75328', store: 'Target', cat: 'Toys & LEGO', price: 34.99, usual: 69.99, url: 'https://www.target.com/p/lego-star-wars-the-mandalorian-helmet-model-75328/-/A-83783459', checked: '08:36 WIB' },
  { id: 49, name: 'LEGO Star Wars SMART Play: Mos Eisley Cantina Set 75425', store: 'Target', cat: 'Toys & LEGO', price: 38.99, usual: 64.99, url: 'https://www.target.com/p/lego-star-wars-smart-play-mos-eisley-cantina-set-75425/-/A-94756892', checked: '08:36 WIB' },
  { id: 50, name: 'LEGO Star Wars SMART Play: Millennium Falcon Set 75426', store: 'Target', cat: 'Toys & LEGO', price: 79.99, usual: 93.99, url: 'https://www.target.com/p/lego-star-wars-smart-play-millennium-falcon-set-75426/-/A-94756881', checked: '08:36 WIB' },
  { id: 51, name: 'Barbie Dream Land Barbie + Ken Convertible Pool Playset', store: 'Target', cat: 'Toys & LEGO', price: 24.99, usual: 54.99, url: 'https://www.target.com/p/barbie-dream-land-barbie-doll-ken-doll-convertible-pool-with-slide-puppy-and-15-accessories/-/A-94998624', checked: '08:36 WIB' },
  { id: 52, name: 'Barbie Dream Camper Playset with 60+ Accessories', store: 'Target', cat: 'Toys & LEGO', price: 69.99, usual: 87.99, url: 'https://www.target.com/p/barbie-dream-camper-playset-with-roof-tent-bbq-grill-with-color-change-feature-and-60-accessories/-/A-93873051', checked: '08:36 WIB' },
  { id: 53, name: 'Apple MacBook Air 13" (M5, 512GB)', store: 'Amazon', cat: 'Laptops & Tablets', price: 999, usual: 1299, url: 'https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8/', checked: '08:57 WIB', note: 'Verified 28 Nov against Black Friday roundups dated 27 Nov naming Amazon (9to5Mac; PC Guide, prices correct 27 Nov evening) — Amazon blocks direct reads.' },
  { id: 54, name: 'Samsung Galaxy S26 Ultra 256GB', store: 'Amazon', cat: 'Phones', price: 949.99, usual: 1399.99, url: 'https://www.amazon.com/dp/B0G4SWDH8P/', checked: '08:57 WIB', note: 'Verified 28 Nov against Black Friday roundups dated 27 Nov naming Amazon (GizmoChina confirmed the price live; PC Guide, prices correct 27 Nov evening).' },
  { id: 55, name: 'Apple AirPods Pro 3', store: 'Amazon', cat: 'Audio', price: 149, usual: 249.99, url: 'https://www.amazon.com/Apple-Cancellation-Translation-Headphones-High-Fidelity/dp/B0FQFB8FMG/', checked: '08:57 WIB', note: 'Verified 28 Nov against Black Friday roundups dated 27 Nov naming Amazon (AppleInsider, 27 Nov; CNN, updated 28 Nov).', also: 'Also $149.99 at Best Buy and Target · $149 at Walmart' },
  { id: 56, name: 'Sony WH-1000XM6 Noise Cancelling Headphones', store: 'Amazon', cat: 'Audio', price: 348, usual: 459.99, url: 'https://www.amazon.com/Sony-WH-1000XM6-Headphones-Microphones-Studio-Quality/dp/B0G6J3SV7P/', checked: '08:57 WIB', note: 'Verified 28 Nov against Black Friday roundups dated 27 Nov naming Amazon (PCWorld, 27 Nov; CNN, updated 28 Nov).' },
  { id: 57, name: 'Dell XPS 13 (Core 5 320, 8GB, 256GB)', store: 'Dell', cat: 'Laptops & Tablets', price: 549.99, usual: 749.99, url: 'https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260', checked: '08:30 WIB', note: 'Dell’s page showed “Sold Out” on one configuration while its own data said InStock — confirm stock at checkout.' },
  { id: 58, name: 'Alienware AW3426DW 34" QD-OLED 280Hz Gaming Monitor', store: 'Dell', cat: 'Monitors', price: 649, usual: 800, url: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-34-280hz-qd-oled-gaming-monitor-aw3426dw/aw3426dw/-', checked: '08:30 WIB' },
  { id: 59, name: 'Alienware AW3926QW 39" 5K OLED Gaming Monitor', store: 'Dell', cat: 'Monitors', price: 999, usual: 1100, url: 'https://www.dell.com/en-us/shop/monitors/apd/alienware-39-5k-oled-gaming-monitor-aw3926qw/aw3926qw/-', checked: '08:30 WIB' },
  { id: 60, name: 'Nintendo Switch 2 (NEW)', store: 'Woot', cat: 'Gaming', price: 469, usual: 499, url: 'https://electronics.woot.com/offers/new-nintendo-switch-2-system', checked: '08:30 WIB' },
];

export const CATEGORIES = [
  'All',
  'TVs',
  'Laptops & Tablets',
  'Phones',
  'Audio',
  'Wearables',
  'Gaming',
  'Home & Kitchen',
  'Monitors',
  'Accessories',
  'Toys & LEGO',
];

export const STORES = ['All', 'Best Buy', 'Walmart', 'Target', 'Amazon', 'Dell', 'Woot'];
