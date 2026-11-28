# Black Friday Deal Finder v3 — Research notes

Most prices were checked on the store's own page (or a Target search page
showing the store's own sale + reg prices) on **Friday 28 Nov 2026,
08:19–08:36 WIB** (01:19–01:36 UTC). Competition opened 27 Nov 2026 00:42
UTC, so every price below is from a sale live after the opening — nothing
stale, nothing invented. The four Amazon prices were re-verified at
**08:57 WIB** the same morning against Black Friday roundups dated 27 Nov
that name Amazon and show the same prices live (see the Amazon section) —
the original TechSpot source for those four was published 26 Nov, before
the competition opened, so it is no longer cited for them.

Method: roundups (The Shortcut, TechSpot, PC Guide, Miles to Memories,
DealNews) crawled 28 Nov 01:19–01:30 UTC, then each product followed to its
store page. Best Buy pages verified in full (price + comparable value +
JSON-LD InStock). Walmart pages show a bot-check on fetch, so the direct
`walmart.com/ip/<id>` URL from the redirector was used and the price taken
from the roundup that names Walmart. Target `howl.link` links land on Target
search pages showing sale + reg prices; product outlinks give direct
`target.com/p/...` URLs, most confirmed with JSON-LD price + InStock on the
product page itself. Amazon direct fetches return HTTP 403, so Amazon
prices are verified through same-day roundups naming Amazon (named per deal
below); no Amazon page was re-fetched, and no Amazon link carries an
affiliate tag.

Dropped: Beats Studio Pro at Walmart ($99/$299) — only a search-page link,
price never verified on a Walmart product page. Hisense 65" H5R1 at Walmart
($228/$398) — no resolvable product link. Sephora/Ulta gift sets — sale
prices but no usual prices. Target items with no reg price (board games $5,
Hiro Roku TV $79.99, Instant Pot $59.99, Cuisinart $99.99, Keurig K-Mini Go
$49.99, pajama pants $5).

Flags:
- Nintendo Switch 2 + Mario Kart World Bundle ($499.99, was $549.99) at Best
  Buy, Walmart and Target: honest signal is "back to launch price" — the
  bundle launched at $499.99 in June 2025, Target reviewers note the $549.99
  tag came from a September hike, so $499.99 is not a new discount.
- Ninja PossibleCooker PRO at Best Buy: page showed "Unavailable" in one
  spot though JSON-LD said InStock — listed, stock to confirm at checkout.
- Dell XPS 13: page top showed "Sold Out" for one config while JSON-LD said
  InStock — listed, stock to confirm at checkout.
- MacBook Neo at Target $649.99: Amazon had it at $599.99 (MacRumors, 27 Nov)
  but no Amazon URL is obtainable, so Target is the listed store.

## Deals (60)

### Best Buy (15)
1. Hisense 98" QD5 Hi-QLED 4K Fire TV (2026) — $799.99 / $2,499.99 — https://www.bestbuy.com/site/6685580.p?skuId=6685580
2. LG 65" C6 OLED evo — $1,399.99 / $2,699.99 — https://www.bestbuy.com/site/6673112.p?skuId=6673112
3. Apple iPhone Air 256GB unlocked — $799.99 / $1,099.99 — https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2
4. Sony WH-1000XM5 — $169.99 / $398.00 — https://www.bestbuy.com/site/6505727.p?skuId=6505727
5. HP OmniBook 5 14" 2K OLED (Core 5, 8GB, 256GB) — $449.99 / $799.99 — https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110
6. bella PRO SmartCrisp 8-qt Touchscreen Air Fryer — $49.99 / $129.99 — https://www.bestbuy.com/product/bella-pro-smartcrisp-8-qt-touchscreen-air-fryer-stainless-steel/J3P5RSSWRR
7. Ninja 14-in-1 PossibleCooker PRO 8.5-qt — $99.99 / $199.99 — https://www.bestbuy.com/product/ninja-14-in-1-possiblecooker-pro-8-5-qt-multi-cooker-with-slow-cooker-dutch-oven-steamer-more-stone-purple/JXJVXL85GQ
8. KitchenAid 5.5-qt Bowl-Lift Stand Mixer — $299.99 / $499.99 — https://www.bestbuy.com/product/kitchenaid-5-5-quart-bowl-lift-stand-mixer-empire-red/J3KHVGJX9H
9. TCL 65" S4CF 4K Fire TV (2026) — $229.99 / $469.99 — https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP
10. BISSELL Little Green Mini Cordless — $69.99 / $129.99 — https://www.bestbuy.com/product/bissell-little-green-mini-cordless-tea-with-black-accents/J7JZ6T5KJ8
11. Lenovo IdeaPad Slim 3i 15.6" (N150, 8GB, 128GB) — $249.99 / $399.99 — https://www.bestbuy.com/product/lenovo-ideapad-slim-3i-15-6-full-hd-laptop-intel-processor-n150-2024-8gb-memory-128gb-storage-abyss-blue/JJGH3RG86C
12. Nintendo Switch 2 + Mario Kart World Bundle — $499.99 / $549.99 — https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7H7ZYG559/sku/6689812
13. Logitech MX Master 3S — $75.99 / $99.99 — https://www.bestbuy.com/product/logitech-mx-master-3s-bluetooth-edition-performance-wireless-optical-mouse-with-ultra-fast-scrolling-and-quiet-clicks-wireless-black/J7H7ZYG559
14. Apple Mac mini M4 16GB/256GB — $649 / $799 — https://www.bestbuy.com/product/apple-mac-mini-desktop-m4-chip-built-for-apple-intelligence-16gb-memory-256gb-ssd-silver/JJGCQXH2S4
15. Apple AirPods Pro 3 — $149.99 / $249.99 — https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F

### Walmart (5)
16. Nintendo Switch 2 + Mario Kart World Bundle — $499 / $549.99 — https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029
17. Apple AirPods Pro 3 — $149 / $249 — https://mttswdr.co/walmart-airpods-pro-3 (redirector to the Walmart product page)
18. Meta Quest 3S 128GB — $297 / $349.99 — https://www.walmart.com/ip/17134772732
19. PS5 DualSense Wireless Controller — $54 / $74.99 — https://www.walmart.com/ip/18248000428
20. onn 43" 1080p Smart TV — $89 / $178 — https://www.walmart.com/ip/20232568012

### Target (32)
21. Apple iPad (A16) 11" Wi-Fi — $379.99 / $449.99 — https://www.target.com/p/apple-ipad-a16-10-9-inch-wi-fi-2025-11th-generation/-/A-94651515
22. Apple MacBook Neo (A18 Pro, 2026) 256GB — $649.99 / $699.99 — https://www.target.com/p/apple-macbook-neo-a18-pro-2026-laptop/-/A-95288385
23. Apple AirPods Pro 3 — $149.99 / $249.99 — https://mttswdr.co/target-airpods-pro-3-deal (redirector to Target's own product page, JSON-LD $149.99 InStock)
24. Apple Watch Series 12 — $299.99 / $399.99 — https://www.target.com/p/apple-watch-series-12/-/A-1013556561
25. PS5 DualSense Wireless Controller — $54.99 / $74.99 — https://www.target.com/p/dualsense-wireless-controller-for-playstation-5/-/A-83377785
26. Apple Watch SE 3 — $179.99 / $249.99 — https://www.target.com/p/apple-watch-se-3/-/A-94966464
27. Apple Watch Series 11 — $259.99 / $399.99 — https://www.target.com/p/apple-watch-series-11/-/A-94966472
28. Apple AirTag (2nd gen) 1-pack — $18.99 / $29.99 — https://www.target.com/p/apple-airtag-2nd-generation/-/A-95228359
29. Apple AirPods Max 2 — $429.99 / $549.99 — https://www.target.com/p/apple-airpods-max-2/-/A-1010453160
30. Apple iPad mini (A17 Pro) Wi-Fi (2024) — $499.99 / $599.99 — https://www.target.com/p/apple-ipad-mini-a17-pro-wi-fi-2024/-/A-94152198
31. Apple iPad Air (M4) Wi-Fi — $649.99 / $749.99 — https://www.target.com/p/apple-ipad-air-m4-wi-fi/-/A-95285678
32. Apple iPad Pro (M5) Wi-Fi — $1,099.99 / $1,199.99 — https://www.target.com/p/apple-ipad-pro-m5-wi-fi-with-standard-glass/-/A-95022708
33. Amazon Kindle 6" e-Reader (2024) — $119.99 / $149.99 — https://www.target.com/p/amazon-kindle-6-34-e-reader-2024-black/-/A-91563144
34. DualSense Edge Wireless Controller for PS5 — $169.99 / $199.99 — https://www.target.com/p/dualsense-edge-wireless-controller-for-playstation-5/-/A-94894749
35. Logitech G29 Driving Force Racing Wheel + Pedals — $199.99 / $299.99 — https://www.target.com/p/logitech-g29-driving-force-racing-wheel-and-pedals-for-playstation-4-5-pc/-/A-86542996
36. Xbox Series X|S Wireless Controller — $42.99 / $48.99 — https://www.target.com/p/xbox-series-x-s-wireless-controller/-/A-81874852
37. Backbone One PlayStation Edition (USB-C) Gen 2 — $59.99 / $99.99 — https://www.target.com/p/backbone-one-mobile-gaming-controller-for-android-playstation-edition-white-usb-c/-/A-88863721
38. PowerA Nintendo Switch 2 Advantage Wireless Controller — $51.99 / $59.99 — https://www.target.com/p/powera-nintendo-switch-2-advantage-wireless-controller-black/-/A-95001191
39. Hogwarts Legacy — PlayStation 5 — $19.99 / $28.49 — https://www.target.com/p/hogwarts-legacy-playstation-5/-/A-86267033
40. Call of Duty: Modern Warfare 4 — PlayStation 5 — $59.99 / $69.99 — https://www.target.com/p/call-of-duty-modern-warfare-4-playstation-5/-/A-1011824175
41. Garmin vivoactive 5 — $169.99 / $249.99 — https://www.target.com/p/garmin-vivoactive-5/-/A-93796317
42. Apple iPad mini Wi-Fi (A20 Pro) 128GB — $669.99 / $699.99 — https://www.target.com/p/apple-ipad-mini-wi-fi-a20-pro/-/A-1014861580
43. OtterBox iPad (A16) Defender Series Case — $66.49 / $94.99 — https://www.target.com/p/otterbox-defender-pro-series-for-ipad-10th-generation-baja-beach/-/A-87206004
44. Apple Pencil (USB-C) — $69.99 / $79.99 — https://www.target.com/p/apple-pencil-usb-c/-/A-89564384
45. Apple Magic Keyboard Folio for iPad (A16) — $199.99 / $249.99 — https://www.target.com/p/apple-magic-keyboard-folio-for-ipad-10th-generation/-/A-85963493
46. Nintendo Switch 2 + Mario Kart World Bundle — $499.99 / $549.99 — https://www.target.com/p/nintendo-switch-2-mario-kart-world-bundle/-/A-1013129025
47. LEGO Star Wars SMART Play: Luke's Landspeeder Set 75420 — $22.74 / $33.99 — https://www.target.com/p/lego-star-wars-smart-play-luke-8217-s-landspeeder-set-75420/-/A-94756883
48. LEGO Star Wars The Mandalorian Helmet 75328 — $34.99 / $69.99 — https://www.target.com/p/lego-star-wars-the-mandalorian-helmet-model-75328/-/A-83783459
49. LEGO Star Wars SMART Play: Mos Eisley Cantina Set 75425 — $38.99 / $64.99 — https://www.target.com/p/lego-star-wars-smart-play-mos-eisley-cantina-set-75425/-/A-94756892
50. LEGO Star Wars SMART Play: Millennium Falcon Set 75426 — $79.99 / $93.99 — https://www.target.com/p/lego-star-wars-smart-play-millennium-falcon-set-75426/-/A-94756881
51. Barbie Dream Land Barbie + Ken Convertible Pool Playset — $24.99 / $54.99 — https://www.target.com/p/barbie-dream-land-barbie-doll-ken-doll-convertible-pool-with-slide-puppy-and-15-accessories/-/A-94998624
52. Barbie Dream Camper Playset — $69.99 / $87.99 — https://www.target.com/p/barbie-dream-camper-playset-with-roof-tent-bbq-grill-with-color-change-feature-and-60-accessories/-/A-93873051

### Amazon (4) — re-verified 28 Nov 08:57 WIB (see intro)
53. Apple MacBook Air 13" (M5, 512GB) — $999 / $1,299 — https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8/ — sources: 9to5Mac Black Friday Mac roundup, 27 Nov ("M5 MacBook Air at $999 … still live"); PC Guide, prices correct 27 Nov evening
54. Samsung Galaxy S26 Ultra 256GB — $949.99 / $1,399.99 — https://www.amazon.com/dp/B0G4SWDH8P/ — sources: GizmoChina, 27 Nov ("confirmed that price is still live"); PC Guide, prices correct 27 Nov evening; 9to5Toys, 27 Nov
55. Apple AirPods Pro 3 — $149 / $249.99 — https://www.amazon.com/Apple-Cancellation-Translation-Headphones-High-Fidelity/dp/B0FQFB8FMG/ — sources: AppleInsider, 27 Nov 08:49 EST ("$149 at Amazon"); CNN Underscored, updated 28 Nov ("$149 at Amazon"); MacRumors, 27 Nov
56. Sony WH-1000XM6 — $348 / $459.99 — https://www.amazon.com/Sony-WH-1000XM6-Headphones-Microphones-Studio-Quality/dp/B0G6J3SV7P/ — sources: PCWorld, 27 Nov ("On sale for $348 on Amazon"); CNN Underscored, updated 28 Nov ("$348 at Amazon"); DealNews, verified 27 Nov

### Dell (3)
57. Dell XPS 13 (Core 5 320, 8GB, 256GB) — $549.99 / $749.99 — https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260
58. Alienware AW3426DW 34" QD-OLED 280Hz Gaming Monitor — $649 / $800 — https://www.dell.com/en-us/shop/monitors/apd/alienware-34-280hz-qd-oled-gaming-monitor-aw3426dw/aw3426dw/-
59. Alienware AW3926QW 39" 5K OLED Gaming Monitor — $999 / $1,100 — https://www.dell.com/en-us/shop/monitors/apd/alienware-39-5k-oled-gaming-monitor-aw3926qw/aw3926qw/-

### Woot (1)
60. Nintendo Switch 2 (NEW) — $469 / $499 — https://electronics.woot.com/offers/new-nintendo-switch-2-system
