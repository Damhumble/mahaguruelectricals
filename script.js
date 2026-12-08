/**
 * ============================================================================
 * MAHAGURU ELECTRICALS - PRODUCT & BRAND CATALOG DATA
 * ============================================================================
 * HOW TO SWAP IN YOUR LOCAL PHOTOS & LOGOS:
 * 1. Place your brand logo files in an `./images/brands/` folder and update `logoUrl`.
 *    (If an image fails to load or is left empty, the site automatically renders a crisp
 *    typographic brand badge so nothing ever looks broken.)
 * 2. Place your actual product photos in `./images/products/` and update `image` URLs.
 * ============================================================================
 */

// 1. ALL AUTHORIZED BRANDS (Used in Rolling Marquee & Category Badges)
const ALL_BRANDS = [
  // Electrical Brands
  { name: "Havells", dept: "Electricals", logoUrl: "./imagesfolder/Havells-logo.png" },
  { name: "Polycab", dept: "Electricals", logoUrl: "./imagesfolder/polycab.png" },
  { name: "Finolex", dept: "Electricals", logoUrl: "./imagesfolder/finolex.jpg" },
  { name: "Goldmedal", dept: "Electricals", logoUrl: "./imagesfolder/gold.webp" },
  { name: "Hills Cab", dept: "Electricals", logoUrl: "./imagesfolder/hills.png" },
  { name: "Crompton", dept: "Electricals", logoUrl: "./imagesfolder/crom.png" },
  { name: "Philips", dept: "Electricals", logoUrl: "https://amirelectronicvista.com/wp-content/uploads/2023/04/FLYMAX-6.jpg" },
  { name: "Legrand", dept: "Electricals", logoUrl: "./imagesfolder/Legrand-logo.jpg" },
  { name: "Atomberg", dept: "Electricals", logoUrl: "https://m.media-amazon.com/images/S/stores-image-uploads-eu-prod/a/AmazonStores/A21TJRUUN4KGV/64bc9e84eb4c5b6cc701d034d9d1ce61.w5223.h3409.png" },
  { name: "V-Guard", dept: "Electricals", logoUrl: "./imagesfolder/vguard.webp" },
  { name: "Venus", dept: "Electricals", logoUrl: "./imagesfolder/venus.jpg" },
  { name: "Sturlite", dept: "Electricals", logoUrl: "./imagesfolder/sturlite.webp" },
  { name: "Fulux", dept: "Electricals", logoUrl: "./imagesfolder/fulux.jpg" },
  { name: "Koncept", dept: "Electricals", logoUrl: "./imagesfolder/koncept.png" },
  { name: "Vihaan", dept: "Electricals", logoUrl: "./imagesfolder/vihan.jpg" },
  { name: "Remi", dept: "Electricals", logoUrl: "./imagesfolder/remi.jpg" },
  { name: "Orient", dept: "Electricals", logoUrl: "https://thumb.wikimedia.org/wikipedia/en/thumb/2/25/Orient_Electric.svg/1280px-Orient_Electric.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail" },
  { name: "AV", dept: "Electricals", logoUrl: "./imagesfolder/AV-white.png" },

  // Sanitaryware & Plumbing Brands
  { name: "Jaquar", dept: "Sanitaryware", logoUrl: "./sanitarybrand/jaguar.png" },
  { name: "Parryware", dept: "Sanitaryware", logoUrl: "./sanitarybrand/parryware.jpg" },
  { name: "Cera", dept: "Sanitaryware", logoUrl: "./sanitarybrand/cera.png" },
  { name: "Astral Pipes", dept: "Sanitaryware", logoUrl: "./sanitarybrand/astral.jpg" },
  { name: "Watertec", dept: "Sanitaryware", logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToXWB-ehYoUIZ3DZQt8v_WeEPnt-37Y9k81MTyZegGIhKusbvGFKScGbU&s=10" },
  { name: "Bafit", dept: "Sanitaryware", logoUrl: "https://bafit.in/wp-content/uploads/2022/08/logo.png" },
  { name: "Soul", dept: "Sanitaryware", logoUrl: "./sanitarybrand/soul.png" },
  { name: "Toy", dept: "Sanitaryware", logoUrl: "./sanitarybrand/toy.png" },
  { name: "Bathcoach", dept: "Sanitaryware", logoUrl: "./sanitarybrand/bathcoach.png" },
  { name: "Chalco", dept: "Sanitaryware", logoUrl: "./sanitarybrand/chalco.png" }
];

// 2. COMPLETE PRODUCT CATEGORIES & DRILL-DOWN ITEMS WITH DIMENSIONS
const CATALOG_CATEGORIES = [
  // ================= ELECTRICALS =================
  {
    id: "wires-cables",
    department: "Electricals",
    title: "Wires & Cables",
    shortDesc: "FR, FRLS & ZHFR multi-strand copper house wiring coils and armored cables.",
    specSummary: "1.0 – 6.0 sq.mm | 90m Coils",
    // Swap with your actual local photo e.g. "./images/products/wires.jpg"
    image: "./product/wiresss.jpg",
    brands: ["Havells", "Polycab", "Finolex", "Hills Cab"],
    products: [
      {
        brand: "Havells",
        name: "Havells Life Line Plus S3 HRFR Wire",
        image: "https://havells.com/media/catalog/product/import/Flexible-Cables/WHFFDNRA11X0.jpg?width=1200&height=1200&canvas=1200,1200&quality=100&bg-color=255,255,255&fit=bounds",
        specs: {
          "Conductor Sizes": "1.0, 1.5, 2.5, 4.0 sq.mm",
          "Coil Length": "90 Meters",
          "Insulation": "Heat Resistant Flame Retardant"
        }
      },
      {
        brand: "Polycab",
        name: "Polycab Optima Plus FRLS House Wire",
        image: "https://m.media-amazon.com/images/I/61Cjf-HR09L.jpg",
        specs: {
          "Conductor Sizes": "1.0, 1.5, 2.5, 4.0, 6.0 sq.mm",
          "Coil Length": "90m / 180m Project Pack",
          "Voltage Grade": "Up to 1100V"
        }
      },
      {
        brand: "Finolex",
        name: "Finolex Gold FR PVC Insulated Wire",
        image: "https://services.ibo.com/media/v1/products/images/52779e89-25c0-421b-bfb5-49898f339c43/finolex-gold-4-sq-mm-black-90-m-fr-pvc-insulated-wire-1.webp",
        specs: {
          "Conductor Sizes": "1.0, 1.5, 2.5, 4.0 sq.mm",
          "Coil Length": "90 Meters",
          "Core Material": "99.97% Pure Electrolytic Copper"
        }
      },
      {
        brand: "Hills Cab",
        name: "Hills Cab FIREX Triple Layer Wire",
        image: "https://hillscab.in/wp-content/uploads/2021/09/1-Firex.png",
        specs: {
          "Conductor Sizes": "1.0, 1.5, 2.5, 4.0 sq.mm",
          "Coil Length": "90 Meters",
          "Application": "Domestic & Commercial Conduits"
        }
      }
    ]
  },
  {
    id: "led-lights",
    department: "Electricals",
    title: "LED Lights & Panels",
    shortDesc: "Recessed ceiling panels, COB spotlights, downlights, and LED battens.",
    specSummary: "3W – 36W | Cutout 55mm – 200mm",
    image: "./product/cob.png",
    brands: ["Goldmedal", "Crompton", "Philips", "Fulux", "Sturlite"],
    products: [
      {
        brand: "Philips",
        name: "Philips Astra Slim LED Panel Light",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5nEXloEAcyHgWarzX_m0H8gVLUYcV6aoCggg_zc3FirVaTl4CHskJ_Us&s=10",
        specs: {
          "Wattage Options": "6W, 12W, 15W, 18W, 22W",
          "Cutout Size": "100mm to 200mm (Round/Square)",
          "Color Temp": "3000K Warm / 4000K / 6500K Cool"
        }
      },
      {
        brand: "Crompton",
        name: "Crompton Star Lord Recessed Downlighter",
        image: "https://m.media-amazon.com/images/I/61Gg7Gp0tnL._AC_UF894,1000_QL80_.jpg",
        specs: {
          "Wattage Options": "7W, 12W, 15W",
          "Cutout Dimension": "75mm / 115mm / 145mm",
          "Surge Protection": "Up to 2.5 kV"
        }
      },
      {
        brand: "Goldmedal",
        name: "Goldmedal G-Glaze Surface & Concealed LED",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl_S0tGlI4XtXaBvSTiXWhIU-oYPq9hDiC83momuN-Pb2g9IUYJZMnL3pt&s=10",
        specs: {
          "Wattage Options": "8W, 15W, 20W",
          "Outer Diameter": "120mm / 170mm / 225mm",
          "Mounting": "False Ceiling / Surface Rim"
        }
      },
      {
        brand: "Fulux",
        name: "Fulux Architectural COB Spot Downlight",
        image: "./product/fuluxlight.png",
        specs: {
          "Wattage Options": "3W, 7W, 12W, 18W",
          "Cutout Size": "55mm / 75mm / 95mm",
          "Beam Angle": "36° Tiltable Focus"
        }
      },
      {
        brand: "Sturlite",
        name: "Sturlite Pro LED Batten & Panel Series",
        image: "https://m.media-amazon.com/images/I/718XuY3Sf2L.jpg",
        specs: {
          "Length / Size": "2ft (10W) / 4ft (20W, 24W)",
          "Color Temp": "6500K Cool Day White",
          "Body": "Extruded Polycarbonate"
        }
      }
    ]
  },
  {
    id: "switches-switchboards",
    department: "Electricals",
    title: "Switches & Switchboards",
    shortDesc: "Modular switches, sockets, fan regulators, and designer cover plates.",
    specSummary: "1M to 12M Modular Plates",
    image: "./product/switches.jpg",
    brands: ["Goldmedal", "Koncept", "Legrand", "Vihaan"],
    products: [
      {
        brand: "Goldmedal",
        name: "Goldmedal Curve / Air Modular Switch Plates",
        image: "https://www.goldmedalindia.com/air/wp-content/uploads/2017/10/Goldmedal-a3.png",
        specs: {
          "Plate Sizes": "1M, 2M, 3M, 4M, 6M, 8M, 12M",
          "Switch Rating": "6A / 10A / 16A / 20A",
          "Finish": "Glossy White, Graphite, Glass"
        }
      },
      {
        brand: "Legrand",
        name: "Legrand Myrius / Lyncus Modular Series",
        image: "https://cdn.legrand.co.in/legrand/public/arteor-1.jpg",
        specs: {
          "Plate Sizes": "1M, 2M, 3M, 4M, 6M, 8M, 12M",
          "Dimensions (8M)": "245mm x 90mm Standard Box",
          "Safety": "Child-Safe Shuttered Sockets"
        }
      },
      {
        brand: "Koncept",
        name: "Koncept Sleek Modular Switches & Sockets",
        image: "https://cpimg.tistatic.com/10974996/b/4/extra-10974996.png",
        specs: {
          "Plate Sizes": "1M to 12M Horizontal/Vertical",
          "Rating": "10AX 1-Way / 2-Way Switches",
          "Material": "FR Grade Polycarbonate"
        }
      },
      {
        brand: "Vihaan",
        name: "Vihaan Modular Switchboards & Accessories",
        image: "./product/vihanswitch.png",
        specs: {
          "Plate Sizes": "2M, 3M, 4M, 6M, 8M, 12M",
          "Modules": "USB Chargers, Dimmers, MCBs",
          "Compatibility": "Standard GI / PVC Concealed Boxes"
        }
      }
    ]
  },
  {
    id: "fans-exhausts",
    department: "Electricals",
    title: "Fans & Exhausts",
    shortDesc: "Energy-saving BLDC ceiling fans, high-speed fans, pedestal & exhaust fans.",
    specSummary: "600mm – 1400mm Sweep",
    image: "./product/fans.png",
    brands: ["Atomberg", "V-Guard", "Goldmedal", "Crompton", "Remi", "Orient"],
    products: [
      {
        brand: "Atomberg",
        name: "Atomberg Renesa BLDC Smart Ceiling Fan",
        image: "./product/renesa.png",
        specs: {
          "Sweep Sizes": "600mm, 900mm, 1200mm, 1400mm",
          "Power Consumption": "28W BLDC Motor (5-Star)",
          "Control": "Smart IR Remote with Boost Mode"
        }
      },
      {
        brand: "Crompton",
        name: "Crompton Energion & HighSpeed Ceiling Fans",
        image: "https://www.crompton.co.in/cdn/shop/files/HSHighspeed_Brown__1angle_1.png?v=1772789673&width=1946",
        specs: {
          "Sweep Sizes": "900mm, 1200mm, 1400mm",
          "Air Delivery": "220 – 240 CMM",
          "Motor": "100% Copper Winding"
        }
      },
      {
        brand: "V-Guard",
        name: "V-Guard Glado Prime BLDC Fans",
        image: "https://www.vguard.in/uploads/product/glado-prime-bldc-rc-choco-brown.jpg",
        specs: {
          "Sweep Sizes": "600mm, 1200mm, 1400mm",
          "Speed": "350 – 380 RPM",
          "Warranty": "2 to 3 Years Manufacturer"
        }
      },
      {
        brand: "Goldmedal",
        name: "Goldmedal Aero Designer Ceiling Fan",
        image: "https://m.media-amazon.com/images/I/41uzEOXbVlL._AC_UF894,1000_QL80_.jpg",
        specs: {
          "Sweep Size": "1200mm (48 Inches)",
          "Blades": "Aerodynamic Aluminium Blades",
          "Finishes": "Matte Brown, Ivory, Metallic"
        }
      },
      {
        brand: "Remi",
        name: "Remi Heavy-Duty Exhaust & Pedestal Fans",
        image: "https://m.media-amazon.com/images/I/715ubhaGrhL._AC_UF894,1000_QL80_.jpg",
        specs: {
          "Exhaust Sizes": "150mm, 200mm, 250mm, 300mm",
          "Pedestal Sweep": "400mm / 450mm",
          "Application": "Kitchen, Bathroom & Industrial"
        }
      }
    ]
  },
  {
    id: "geysers",
    department: "Electricals",
    title: "Geysers & Water Heaters",
    shortDesc: "Instant and storage water heaters with glass-lined tanks for hard water.",
    specSummary: "6L, 10L, 15L, 25L Capacity",
    image: "./product/heater.jpg",
    brands: ["Venus", "Crompton", "Havells"],
    products: [
      {
        brand: "Venus",
        name: "Venus MegaPlus Porcelain Enamel Storage Geyser",
        image: "https://m.media-amazon.com/images/I/51GgtRuovoL._AC_UF1000,1000_QL80_.jpg",
        specs: {
          "Capacities": "6L, 10L, 15L, 25L",
          "Orientation": "Vertical & Horizontal Models",
          "Pressure Rating": "8 Bar (Suitable for High-Rise)"
        }
      },
      {
        brand: "Havells",
        name: "Havells Monza EC / Instanio Water Heater",
        image: "https://rukminim3.flixcart.com/image/480/640/xif0q/water-geyser/b/p/h/-original-imahfg7f5qqnfcfy.jpeg?q=80",
        specs: {
          "Capacities": "3L Instant | 10L, 15L, 25L Storage",
          "Tank Coating": "Feroglas Technology",
          "Power": "2000W / 3000W"
        }
      },
      {
        brand: "Crompton",
        name: "Crompton Arno Neo 5-Star Storage Geyser",
        image: "https://m.media-amazon.com/images/I/31LhWWIDS8L.jpg",
        specs: {
          "Capacities": "6L, 10L, 15L, 25L",
          "Dimensions (15L)": "330mm x 315mm x 462mm",
          "Safety": "3-Level Thermal Cut-out"
        }
      }
    ]
  },
  {
    id: "door-bells",
    department: "Electricals",
    title: "Door Bells & Chimes",
    shortDesc: "Wired ding-dong bells, multi-tune musical chimes, and wireless remote bells.",
    specSummary: "Wired 230V & Wireless 100m",
    image: "./product/bells.jpg",
    brands: ["Goldmedal", "Wite N Wite"],
    products: [
      {
        brand: "Goldmedal",
        name: "Goldmedal Woofer Ding-Dong & Musical Chime",
        image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/electric-door-bell/e/f/r/203052-goldmedal-original-imahmczdne7a7brs.jpeg?q=70",
        specs: {
          "Type": "Wired 230V AC & Wireless Plug-in",
          "Sound Options": "Classic Ding-Dong / 32 Polyphonic Tunes",
          "Dimensions": "165mm x 105mm x 45mm"
        }
      },
      {
        brand: "Goldmedal",
        name: "Goldmedal G-Space Ding-Dong Bell",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTro4YtGZr5J4QHi5_MMZwUdOLUuf5UwskKE0Y4Y-Zbj1mFe7dOMWhOl18&s=10",
        specs: {
          "Type": "Wired Surface Mount",
          "Coil": "100% Copper Sound Coil",
          "Dimensions": "150mm x 95mm x 40mm"
        }
      }
    ]
  },
  {
    id: "luxury-chandeliers",
    department: "Electricals",
    title: "Luxury Chandeliers",
    shortDesc: "Statement crystal, modern LED ring, and duplex staircase chandeliers.",
    specSummary: "400mm – 1200mm Diameter",
    image: "./product/mthumb.jpg",
    brands: ["Designer Collection"],
    products: [
      {
        brand: "Designer Collection",
        name: "Modern Multi-Ring LED Hanging Chandelier",
        image: "https://m.media-amazon.com/images/I/61GNMlhyjfL.jpg",
        specs: {
          "Ring Diameters": "400mm + 600mm + 800mm (3-Ring)",
          "Suspension Height": "Adjustable up to 1500mm",
          "Lighting Mode": "3-in-1 Warm, Natural & Cool White"
        }
      },
      {
        brand: "Designer Collection",
        name: "K9 Crystal Duplex Staircase Chandelier",
        image: "https://www.homedecorcompany.in/cdn/shop/files/WhatsAppImage2023-11-18at5.54.14PM_1.jpg?v=1750452620",
        specs: {
          "Base Diameter": "500mm / 600mm / 800mm Round",
          "Drop Height": "1800mm to 3000mm (6ft – 10ft)",
          "Finish": "Electroplated Gold / Chrome"
        }
      }
    ]
  },
  {
    id: "gate-lights",
    department: "Electricals",
    title: "Gate & Pillar Lights",
    shortDesc: "Weatherproof outdoor pillar lamps, main gate lanterns, and boundary lights.",
    specSummary: "IP65 Weatherproof | 8\" – 16\" Base",
    image: "./product/gate.webp",
    brands: ["Fulux"],
    products: [
      {
        brand: "Fulux",
        name: "Fulux Architectural Pillar & Gate Lantern",
        image: "https://m.media-amazon.com/images/I/71BkZrPJQvL._AC_UF894,1000_QL80_.jpg",
        specs: {
          "Base Dimensions": "200mm x 200mm / 250mm x 250mm",
          "Height": "300mm to 450mm",
          "Protection": "IP65 Rain & Dust Proof (E27 / Inbuilt LED)"
        }
      }
    ]
  },
  {
    id: "rope-lights",
    department: "Electricals",
    title: "LED Rope & Strip Lights",
    shortDesc: "Flexible cove lighting rolls for false ceilings, profiles, and festive decor.",
    specSummary: "5m & 50m Rolls | 8W – 14W/m",
    image: "./product/ropelights.webp",
    brands: ["AV", "Fulux"],
    products: [
      {
        brand: "Fulux",
        name: "Fulux High-Lumen 220V Cove LED Rope Light",
        image: "./product/fulrope.png",
        specs: {
          "Roll Lengths": "5 Meters / 50 Meters Full Roll",
          "Wattage": "9W / 12W per Meter (120 LEDs/m)",
          "Shades": "Warm White, Natural White, Blue, Pink"
        }
      },
      {
        brand: "AV",
        name: "AV Flexible Silicon Profile & Rope Light",
        image: "https://m.media-amazon.com/images/I/61OCF4-UeEL.jpg",
        specs: {
          "Roll Lengths": "5m / 50m Cuttable Every 1m",
          "Width": "8mm / 10mm Slim Profile Fit",
          "Rating": "IP65 Waterproof Jacket"
        }
      }
    ]
  },

  // ================= SANITARYWARE & PLUMBING =================
  {
    id: "cpvc-upvc-pipes",
    department: "Sanitaryware",
    title: "CPVC & UPVC Pipes & Fittings",
    shortDesc: "Hot & cold water plumbing pipes, SWR drainage pipes, elbows, tees, and valves.",
    specSummary: "½\" to 2\" Dia | SDR 11 & 13.5",
    image: "./sanprod/cpvc.webp",
    brands: ["Astral Pipes", "Watertec", "Chalco"],
    products: [
      {
        brand: "Astral Pipes",
        name: "Astral CPVC Pro Hot & Cold Water Pipes",
        image: "https://www.astralpipes.com/wp-content/uploads/2023/03/CPVC_Front-Shot.png",
        specs: {
          "Pipe Diameters": "½\" (15mm), ¾\" (20mm), 1\" (25mm), 1¼\", 1½\", 2\"",
          "Pressure Class": "SDR 11 & SDR 13.5 (3m / 5m Lengths)",
          "Fittings": "Brass Elbows, Tees, Couplers, Ball Valves"
        }
      },
      {
        brand: "Watertec",
        name: "Watertec UPVC Plumbing Pipes & Polymer Valves",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ5Hv8r_48wJ2THta7ib6udQ8uXjYrNhcH84bpysHDLqrDwaJmiKaqHiVA&s=10",
        specs: {
          "Pipe Diameters": "½\", ¾\", 1\", 1.5\", 2\" Schedule 40/80",
          "Valves": "Concealed Stop Cocks, Ball Valves, NRVs",
          "Application": "Cold Water Distribution & Overhead Tanks"
        }
      },
      {
        brand: "Chalco",
        name: "Chalco Heavy-Duty Plumbing Pipes & Fittings",
        image: "https://5.imimg.com/data5/SELLER/Default/2024/9/448340441/MN/TB/XS/220152115/10-l-asian-tractor-emulsion-advanced-paint-500x500.jpg",
        specs: {
          "Pipe Diameters": "15mm to 50mm (½\" to 2\")",
          "Standard Length": "3 Meters (10 Feet)",
          "Jointing": "Solvent Cement Cold Weld"
        }
      }
    ]
  },
  {
    id: "faucets-mixers",
    department: "Sanitaryware",
    title: "Faucets, Taps & Mixers",
    shortDesc: "Single-lever diverters, wall mixers, pillar cocks, bib cocks, and angle valves.",
    specSummary: "½\" BSP Standard Threading",
    image: "./sanprod/taps.jpg",
    brands: ["Jaquar", "Parryware", "Cera", "Watertec"],
    products: [
      {
        brand: "Jaquar",
        name: "Jaquar Continental / Florentine Wall Mixer & Pillar Cock",
        image: "https://mykit.in/crm/public/uploads/product_images_1000x1000/FLR5015.jpg",
        specs: {
          "Inlet Size": "15mm (½\" BSP) Standard Wall Thread",
          "Cartridge": "Ceramic Disc Quarter-Turn / Single Lever",
          "Finish": "Mirror Chrome Plated Brass"
        }
      },
      {
        brand: "Parryware",
        name: "Parryware Coral / Droplet Bath & Kitchen Taps",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8JmcFvrRUnRZ3D98-WGxY9pcYUDrjZShhm2OPzT63xt9M8ktAX5ulBxR6&s=10",
        specs: {
          "Models": "2-in-1 Bib Cock, Sink Mixer, Angle Valve",
          "Spout Reach": "110mm to 180mm",
          "Warranty": "7 to 10 Years Manufacturer"
        }
      },
      {
        brand: "Cera",
        name: "Cera Single-Lever Concealed Diverter & Spout",
        image: "https://www.cera-india.com/sites/default/files/2024-12/Elante%20Category%20Mobile.jpg",
        specs: {
          "Body Size": "35mm / 40mm High-Flow Cartridge",
          "Connections": "Hot & Cold Inlets + Shower/Spout Outlets",
          "Plate": "Square / Round Chrome Flange"
        }
      },
      {
        brand: "Watertec",
        name: "Watertec Polymer Bib Cocks & Angle Valves",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl4Za1X8VEbroCASFq0xTlQZ-3LpvXBEtIxPrWVKr8dJZ2pTdO-q9kwMy9&s=10",
        specs: {
          "Thread Size": "½\" BSP Rust-Free Engineering Polymer",
          "Models": "Long Body Bib Tap, Pillar Tap, Health Faucet",
          "Durability": "Scale & Corrosion Resistant"
        }
      }
    ]
  },
  {
    id: "sanitaryware-basins-closets",
    department: "Sanitaryware",
    title: "Sanitaryware (Basins & Closets)",
    shortDesc: "Wall-hung closets, single-piece EWCs, tabletop wash basins, and pedestals.",
    specSummary: "S-Trap / P-Trap | Rimless EWC",
    image: "./sanprod/basin.webp",
    brands: ["Cera", "Parryware", "Jaquar", "Bathcoach"],
    products: [
      {
        brand: "Cera",
        name: "Cera Rimless Wall-Hung & Single-Piece EWC",
        image: "https://www.cera-india.com/sites/default/files/S1043144-3_1.jpg",
        specs: {
          "Dimensions": "650mm x 365mm x 740mm (Single Piece)",
          "Trap Options": "S-Trap (100mm / 225mm) & P-Trap (180mm)",
          "Seat Cover": "UF Soft-Close Quick Release"
        }
      },
      {
        brand: "Parryware",
        name: "Parryware Countertop & Pedestal Wash Basins",
        image: "https://civilismart.s3.ap-south-1.amazonaws.com/wp-content/uploads/2026/6/fbb97513a9d940acaefece5366ce7fc8_Parryware_-_Full_Pedestal_Basin_-_civilismart_1_600x400.jpeg",
        specs: {
          "Basin Sizes": "450x350mm / 550x400mm / 600x450mm",
          "Mounting": "Tabletop Vessel, Wall-Hung, Full Pedestal",
          "Glaze": "Anti-Germ Vitreous China"
        }
      },
      {
        brand: "Jaquar",
        name: "Jaquar Laguna / Aria Designer Sanitaryware",
        image: "https://www.jaquar.com/images/thumbs/0043759_ARIA-375x450.jpeg",
        specs: {
          "Wall-Hung Size": "540mm x 360mm x 355mm",
          "Flush System": "3/6 Liters Dual Flush Cistern",
          "Finish": "Pure Gloss White"
        }
      },
      {
        brand: "Bathcoach",
        name: "Bathcoach Ceramic Basins & Cistern Tanks",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyJeejD06bWPJTGc1T8F33oLTCV2aFrMgVkuC5vKkaOA&s",
        specs: {
          "Cistern Capacity": "8L / 10L Dual Flush PVC & Concealed",
          "Basin Shapes": "Oval, Rectangular & Corner",
          "Installation": "Complete Fixing Kit Included"
        }
      }
    ]
  },
  {
    id: "showers-accessories",
    department: "Sanitaryware",
    title: "Showers & Bathroom Accessories",
    shortDesc: "Overhead rain showers, hand showers, health faucets, towel racks, and soap dishes.",
    specSummary: "6\" – 12\" Rain Showers | SS 304",
    image: "./sanprod/q.webp",
    brands: ["Jaquar", "Bafit", "Soul", "Toy", "Bathcoach"],
    products: [
      {
        brand: "Jaquar",
        name: "Jaquar Overhead Maze Rain Shower & Arm",
        image: "https://www.jaquar.com/images/thumbs/0047958_0044173_final%20copy%201920%20x%20450%20_mobile.jpeg",
        specs: {
          "Shower Head Sizes": "150mm (6\"), 200mm (8\"), 300mm (12\")",
          "Shower Arm": "300mm / 450mm Wall & Ceiling Arms",
          "Nozzles": "Rubit Silicone Anti-Limescale"
        }
      },
      {
        brand: "Bafit",
        name: "Bafit SS-304 Bathroom Hardware Set (6-Piece)",
        image: "https://m.media-amazon.com/images/I/51Ycf6n40aL._AC_UF894,1000_QL80_.jpg",
        specs: {
          "Towel Rod Length": "450mm (18\") / 600mm (24\")",
          "Includes": "Towel Rack, Ring, Soap Dish, Tumbler, Robe Hook",
          "Material": "Rust-Proof Stainless Steel 304 Grade"
        }
      },
      {
        brand: "Soul",
        name: "Soul Health Faucet Jet Spray with Flexible Tube",
        image: "https://www.fossahome.com/cdn/shop/files/fossa-premium-bathroom-jet-spray-set-shower-faucet-with-ultra-flexible-hose-handheld-bidet-sprayer-for-toilet-cleaning-leakproof-bathroom-health-faucet-blac.jpg?v=1772083968&width=600",
        specs: {
          "Hose Length": "1.0m / 1.2m / 1.5m SS Braided Tube",
          "Body Material": "Heavy ABS Chrome / Brass Gun",
          "Holder": "Wall Hook Included"
        }
      },
      {
        brand: "Toy",
        name: "Toy Multi-Flow Hand Shower & Rail Kit",
        image: "https://m.media-amazon.com/images/I/71DQmPiU2nL._AC_UF1000,1000_QL80_.jpg",
        specs: {
          "Face Diameter": "100mm / 120mm (3-Mode Spray)",
          "Slide Rail": "600mm Chrome Bar",
          "Inlet": "½\" Universal Shower Hose"
        }
      },
      {
        brand: "Bathcoach",
        name: "Bathcoach Floor Drains, Cockroach Traps & Mirrors",
        image: "https://m.media-amazon.com/images/I/71w8RGMjtDL.jpg",
        specs: {
          "Grating Sizes": "100x100mm (4\"x4\") & 125x125mm (5\"x5\")",
          "Material": "Heavy SS-304 Matte / Glossy",
          "Feature": "Anti-Odor & Cockroach Trap Core"
        }
      }
    ]
  }
];

// ============================================================================
// DOM INITIALIZATION & RENDERING FUNCTIONS
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderBrandMarquee();
  renderCategoryGrids();
  setupLiveSearch();
});

/**
 * 1. Render Continuous Rolling Brand Marquee (Duplicated for seamless loop)
 */
function renderBrandMarquee() {
  const track = document.getElementById("brandMarqueeTrack");
  if (!track) return;

  const createBrandHTML = (brand) => `
    <div class="marquee-brand-item" title="${brand.name} (${brand.dept})">
      <img 
        src="${brand.logoUrl}" 
        alt="${brand.name} logo" 
        onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';"
      />
      <span class="marquee-brand-fallback" style="display:none;">${brand.name}</span>
    </div>
  `;

  // Duplicate array twice so CSS translateX(-50%) loops seamlessly
  const itemsHTML = ALL_BRANDS.map(createBrandHTML).join("");
  track.innerHTML = itemsHTML + itemsHTML;
}

/**
 * 2. Render Electricals & Sanitaryware Category Cards on Homepage
 */
function renderCategoryGrids() {
  const elecGrid = document.getElementById("electricalsCategoryGrid");
  const saniGrid = document.getElementById("sanitarywareCategoryGrid");

  const electricalCategories = CATALOG_CATEGORIES.filter(c => c.department === "Electricals");
  const sanitaryCategories = CATALOG_CATEGORIES.filter(c => c.department === "Sanitaryware");

  elecGrid.innerHTML = electricalCategories.map(createCategoryCardHTML).join("");
  saniGrid.innerHTML = sanitaryCategories.map(createCategoryCardHTML).join("");
}

function createCategoryCardHTML(cat) {
  const brandChips = cat.brands.map(brandName => {
    const brandObj = ALL_BRANDS.find(b => b.name.toLowerCase() === brandName.toLowerCase());
    const logoImg = brandObj
      ? `<img src="${brandObj.logoUrl}" alt="" onerror="this.style.display='none'">`
      : "";
    return `<span class="brand-chip">${logoImg}${brandName}</span>`;
  }).join("");

  return `
    <article class="category-card" onclick="openCategoryDrilldown('${cat.id}')">
      <div class="category-img-wrap">
        <img src="${cat.image}" alt="${cat.title}" loading="lazy" />
        <span class="category-spec-pill">${cat.specSummary}</span>
      </div>
      <div class="category-body">
        <h3>${cat.title}</h3>
        <p class="category-short-desc">${cat.shortDesc}</p>
        <div class="card-brands-label">Available Brands:</div>
        <div class="card-brand-badges">${brandChips}</div>
        <div class="card-cta-bar">
          <span>View Brands &amp; Dimensions</span>
          <span>&rarr;</span>
        </div>
      </div>
    </article>
  `;
}

/**
 * 3. Interactive Drill-Down Grid (Opens when a Category Card is clicked)
 */
let activeCategory = null;

function openCategoryDrilldown(categoryId, preselectedBrand = "ALL") {
  const category = CATALOG_CATEGORIES.find(c => c.id === categoryId);
  if (!category) return;

  activeCategory = category;

  // Hide main catalog & search views; show drilldown view
  document.getElementById("mainCatalogView").hidden = true;
  document.getElementById("searchResultsSection").hidden = true;
  const drilldownSection = document.getElementById("categoryDrilldownView");
  drilldownSection.hidden = false;

  // Populate headers
  document.getElementById("drilldownDepartmentBadge").textContent = category.department;
  document.getElementById("drilldownTitle").textContent = category.title;
  document.getElementById("drilldownDesc").textContent = category.shortDesc;

  // Render Brand Filter Pills
  const filtersContainer = document.getElementById("drilldownBrandFilters");
  const allBrandsList = ["ALL", ...category.brands];
  filtersContainer.innerHTML = allBrandsList.map(brand => `
    <button 
      class="filter-pill ${brand === preselectedBrand ? "active" : ""}" 
      onclick="filterDrilldownByBrand('${brand}')"
    >
      ${brand === "ALL" ? `All Brands (${category.brands.length})` : brand}
    </button>
  `).join("");

  renderDrilldownProducts(category, preselectedBrand);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterDrilldownByBrand(brandName) {
  if (!activeCategory) return;

  // Update active pill styling
  const pills = document.querySelectorAll("#drilldownBrandFilters .filter-pill");
  pills.forEach(pill => {
    const isAll = brandName === "ALL" && pill.textContent.startsWith("All Brands");
    pill.classList.toggle("active", isAll || pill.textContent.trim() === brandName);
  });

  renderDrilldownProducts(activeCategory, brandName);
}

function renderDrilldownProducts(category, selectedBrand) {
  const grid = document.getElementById("drilldownProductsGrid");
  const filteredProducts = selectedBrand === "ALL"
    ? category.products
    : category.products.filter(p => p.brand.toLowerCase() === selectedBrand.toLowerCase());

  grid.innerHTML = filteredProducts.map(product => createProductItemCardHTML(product, category.title)).join("");
}

function createProductItemCardHTML(product, categoryTitle) {
  const specRows = Object.entries(product.specs).map(([key, val]) => `
    <tr>
      <td>${key}</td>
      <td>${val}</td>
    </tr>
  `).join("");

  const whatsappMsg = encodeURIComponent(
    `Hello Mahaguru Electricals, I want to check price & availability for: ${product.brand} - ${product.name} (${categoryTitle}).`
  );

  return `
    <div class="product-item-card">
      <div class="product-item-img">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="product-brand-tag">${product.brand}</span>
        <span class="stock-tag">In Stock</span>
      </div>
      <div class="product-item-body">
        <h4>${product.name}</h4>
        <table class="specs-table">
          <tbody>${specRows}</tbody>
        </table>
        <a 
          href="https://wa.me/918919895597?text=${whatsappMsg}" 
          target="_blank" 
          rel="noopener" 
          class="inquire-item-btn"
        >
          Enquire Price on WhatsApp
        </a>
      </div>
    </div>
  `;
}

/**
 * 4. Return to Main Homepage Catalog
 */
function resetCatalogView() {
  activeCategory = null;
  document.getElementById("categoryDrilldownView").hidden = true;
  document.getElementById("searchResultsSection").hidden = true;
  document.getElementById("mainCatalogView").hidden = false;
}

/**
 * 5. Real-Time Live Search Across Categories, Brands & Dimensions
 */
function setupLiveSearch() {
  const input = document.getElementById("liveSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");

  input.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    clearBtn.hidden = query.length === 0;

    if (query.length === 0) {
      resetCatalogView();
      return;
    }

    performLiveSearch(query);
  });

  clearBtn.addEventListener("click", clearSearch);
}

function clearSearch() {
  const input = document.getElementById("liveSearchInput");
  input.value = "";
  document.getElementById("clearSearchBtn").hidden = true;
  resetCatalogView();
}

function performLiveSearch(query) {
  document.getElementById("mainCatalogView").hidden = true;
  document.getElementById("categoryDrilldownView").hidden = true;

  const searchSection = document.getElementById("searchResultsSection");
  const resultsGrid = document.getElementById("searchResultsGrid");
  const countText = document.getElementById("searchResultsCount");

  searchSection.hidden = false;

  // Flatten all products and match against category, brand, product name, or specs
  const matches = [];
  CATALOG_CATEGORIES.forEach(cat => {
    cat.products.forEach(prod => {
      const specsString = Object.values(prod.specs).join(" ").toLowerCase();
      const searchableText = `${cat.title} ${cat.department} ${prod.brand} ${prod.name} ${specsString}`.toLowerCase();

      if (searchableText.includes(query)) {
        matches.push({ product: prod, categoryTitle: cat.title });
      }
    });
  });

  countText.textContent = `Showing ${matches.length} matching item(s) for "${query}"`;

  if (matches.length === 0) {
    resultsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 32px; border: 1px solid #e5e7eb; border-radius: 6px; text-align: center;">
        <p style="font-weight: 700; margin-bottom: 6px;">No exact product match found for "${query}".</p>
        <p style="color: #4b5563; font-size: 0.92rem; margin-bottom: 14px;">We stock 1,000+ electrical &amp; plumbing items at our 1 Town store.</p>
        <a href="https://wa.me/918919895597?text=Hello%20Mahaguru%20Electricals,%20do%20you%20have%20${encodeURIComponent(query)}?" target="_blank" rel="noopener" class="btn-primary">Ask Store on WhatsApp</a>
      </div>
    `;
  } else {
    resultsGrid.innerHTML = matches
      .map(m => createProductItemCardHTML(m.product, m.categoryTitle))
      .join("");
  }
}