/* =====================================================
   FLIPKART CLONE — script.js  (Enhanced v2)
   ===================================================== */

// ============================================================
// PRODUCT DATA — images from picsum (always loads)
// ============================================================
const PRODUCTS = [
  /* ── MOBILES ── */
  {id:1,name:"Samsung Galaxy S24 Ultra 5G",brand:"Samsung",cat:"Mobiles",price:109999,mrp:134999,
   img:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80",
   rating:4.6,reviews:18450,off:19,badge:"Bestseller",
   desc:"The ultimate Galaxy with 200MP camera, Snapdragon 8 Gen 3, and a refined S Pen experience.",
   highlights:["6.8-inch QHD+ Dynamic AMOLED 2X","200MP Main + 10MP Telephoto","5000mAh battery, 45W charging","12GB RAM | 256GB storage","IP68 water & dust resistance"]},
  {id:2,name:"Apple iPhone 15 Pro Max",brand:"Apple",cat:"Mobiles",price:134900,mrp:159900,
   img:"https://images.unsplash.com/photo-1696446701787-a7f5680c8c1d?w=400&q=80",
   rating:4.8,reviews:27100,off:16,badge:"Top Rated",
   desc:"Titanium design with A17 Pro chip and a 48MP pro-grade camera system.",
   highlights:["6.7-inch Super Retina XDR OLED","A17 Pro chip","USB 3 connector","Action Button","All-day battery life"]},
  {id:3,name:"OnePlus 12 5G",brand:"OnePlus",cat:"Mobiles",price:64999,mrp:74999,
   img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80",
   rating:4.4,reviews:9700,off:13,badge:"New",
   desc:"Hasselblad camera, Snapdragon 8 Gen 3, and 100W SUPERVOOC charging.",
   highlights:["6.82-inch LTPO AMOLED","50MP Hasselblad Camera System","100W SUPERVOOC Charging","16GB RAM | 512GB Storage","Dolby Vision & Atmos"]},
  {id:4,name:"Redmi Note 13 Pro+ 5G",brand:"Xiaomi",cat:"Mobiles",price:29999,mrp:35999,
   img:"https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&q=80",
   rating:4.3,reviews:6200,off:17,badge:null,
   desc:"200MP camera, 120W HyperCharge, and IP68 rating.",
   highlights:["6.67-inch AMOLED 1.5K Display","200MP OIS Camera","120W HyperCharge","IP68 Water Resistant","12GB RAM | 256GB Storage"]},
  {id:5,name:"Vivo X100 Ultra 5G",brand:"Vivo",cat:"Mobiles",price:89999,mrp:99999,
   img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
   rating:4.4,reviews:4300,off:10,badge:null,
   desc:"Zeiss imaging system with 200MP telephoto and Dimensity 9300.",
   highlights:["6.8-inch AMOLED 2K","200MP Zeiss Camera","5500mAh battery","80W FlashCharge","16GB RAM"]},

  /* ── ELECTRONICS ── */
  {id:6,name:"Sony WH-1000XM5 Headphones",brand:"Sony",cat:"Electronics",price:24990,mrp:34990,
   img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
   rating:4.7,reviews:9800,off:29,badge:"Deal",
   desc:"Industry-leading noise canceling with Auto NC Optimizer and 30-hour battery.",
   highlights:["30-hour battery life","Multi-device pairing","Quick Charge: 3 min = 3 hrs","8 mics for clear calls","Foldable design"]},
  {id:7,name:"Apple MacBook Air M3",brand:"Apple",cat:"Electronics",price:114900,mrp:134900,
   img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
   rating:4.8,reviews:15200,off:15,badge:"Bestseller",
   desc:"Supercharged by M3 chip. Up to 18-hour battery life. Ultra-thin design.",
   highlights:["13.6-inch Liquid Retina display","Apple M3 chip","Up to 18-hour battery","1080p FaceTime HD camera","MagSafe 3 charging"]},
  {id:8,name:"Samsung 65\" Neo QLED 4K TV",brand:"Samsung",cat:"Electronics",price:74990,mrp:109900,
   img:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80",
   rating:4.5,reviews:4300,off:32,badge:"Sale",
   desc:"Neo QLED with Quantum Matrix Technology for stunning contrast.",
   highlights:["65-inch Neo QLED 4K","Quantum HDR 32x","120Hz Motion Xcelerator","Tizen Smart OS","OTS Pro sound system"]},
  {id:9,name:"Bose QuietComfort 45",brand:"Bose",cat:"Electronics",price:19990,mrp:29990,
   img:"https://images.unsplash.com/photo-1546435770-a3e736d68c47?w=400&q=80",
   rating:4.5,reviews:7200,off:33,badge:null,
   desc:"World-class noise cancellation in a lightweight, comfortable design.",
   highlights:["24-hour battery","Aware Mode for pass-through","USB-C charging","Foldable design","Amazon Alexa built-in"]},
  {id:10,name:"Logitech MX Master 3S",brand:"Logitech",cat:"Electronics",price:8495,mrp:9995,
   img:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
   rating:4.7,reviews:5600,off:15,badge:null,
   desc:"Advanced performance mouse with ultra-fast MagSpeed scrolling.",
   highlights:["8000 DPI Darkfield sensor","MagSpeed Electromagnetic scroll","Multi-device (3 devices)","Comfortable ergonomic grip","Silent clicks"]},

  /* ── FASHION ── */
  {id:11,name:"Nike Air Max 270 Sneakers",brand:"Nike",cat:"Fashion",price:11995,mrp:14995,
   img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
   rating:4.4,reviews:7600,off:20,badge:null,
   desc:"Nike's biggest heel Air unit yet for all-day comfort.",
   highlights:["Max Air 270 unit","Breathable mesh upper","Foam midsole","Rubber outsole","Available in 8 colours"]},
  {id:12,name:"Levi's 501 Original Fit Jeans",brand:"Levi's",cat:"Fashion",price:2999,mrp:4499,
   img:"https://images.unsplash.com/photo-1475178626620-a4d074967452?w=400&q=80",
   rating:4.3,reviews:5400,off:33,badge:null,
   desc:"The iconic straight-leg jean that started it all.",
   highlights:["100% Cotton","Button-fly closure","5-pocket styling","Regular fit","Machine washable"]},
  {id:13,name:"Adidas Ultraboost 22 Running",brand:"Adidas",cat:"Fashion",price:10999,mrp:14999,
   img:"https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&q=80",
   rating:4.6,reviews:8900,off:27,badge:"Hot",
   desc:"Responsive Boost cushioning for energised runs.",
   highlights:["Primeknit upper","Boost midsole for energy return","Continental rubber outsole","Torsion System","Reflective details"]},
  {id:14,name:"H&M Oversized Hoodie",brand:"H&M",cat:"Fashion",price:1999,mrp:3499,
   img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
   rating:4.1,reviews:3100,off:43,badge:null,
   desc:"Relaxed-fit hoodie in soft cotton-blend fabric.",
   highlights:["80% Cotton, 20% Polyester","Kangaroo pocket","Drawstring hood","Ribbed cuffs & hem","Available S to XXL"]},

  /* ── BEAUTY ── */
  {id:15,name:"L'Oreal Revitalift Serum",brand:"L'Oreal",cat:"Beauty",price:899,mrp:1299,
   img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
   rating:4.3,reviews:6700,off:31,badge:"New",
   desc:"1.5% Pure Hyaluronic Acid Face Serum for plump, bouncy skin.",
   highlights:["30ml","1.5% Hyaluronic Acid","Dermatologist tested","Fragrance free","All skin types"]},
  {id:16,name:"Mamaearth Ubtan Face Wash",brand:"Mamaearth",cat:"Beauty",price:249,mrp:349,
   img:"https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&q=80",
   rating:4.2,reviews:14600,off:29,badge:null,
   desc:"Natural face wash with turmeric and saffron for glowing skin.",
   highlights:["100ml","Turmeric + Saffron formula","No sulfates or parabens","Dermatologically tested","pH balanced"]},
  {id:17,name:"Forest Essentials Kumkumadi Oil",brand:"Forest Essentials",cat:"Beauty",price:2100,mrp:2495,
   img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80",
   rating:4.6,reviews:3200,off:16,badge:"Top Rated",
   desc:"Legendary Ayurvedic facial oil for radiant, luminous skin.",
   highlights:["30ml","Pure Saffron & Manjishtha","No parabens","Suitable for all skin types","Handcrafted in small batches"]},

  /* ── HOME & FURNITURE ── */
  {id:18,name:"IKEA MALM Queen Bed Frame",brand:"IKEA",cat:"Furniture",price:14999,mrp:19999,
   img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
   rating:4.4,reviews:2800,off:25,badge:null,
   desc:"Clean-lined bed frame with a modern Scandinavian feel.",
   highlights:["Solid birch wood","Queen size (160×200cm)","Slatted bed base included","Easy self-assembly","Available in 3 finishes"]},
  {id:19,name:"Dyson V15 Detect Vacuum",brand:"Dyson",cat:"Home",price:52900,mrp:59900,
   img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
   rating:4.7,reviews:4100,off:12,badge:"New",
   desc:"Laser reveals invisible dust. Piezo sensor counts and sizes particles.",
   highlights:["240 AW suction","60-min run time","Anti-tangle conical brush bar","LCD screen","HEPA filtration"]},

  /* ── APPLIANCES ── */
  {id:20,name:"Philips Air Fryer HD9200",brand:"Philips",cat:"Appliances",price:5995,mrp:8995,
   img:"https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80",
   rating:4.5,reviews:8800,off:33,badge:"Bestseller",
   desc:"Up to 90% less fat with Rapid Air technology.",
   highlights:["4.1L capacity","Rapid Air technology","1400W power","Dishwasher-safe parts","7 preset programs"]},
  {id:21,name:"Godrej 236L Frost Free Fridge",brand:"Godrej",cat:"Appliances",price:22490,mrp:32490,
   img:"https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80",
   rating:4.4,reviews:2900,off:31,badge:null,
   desc:"236L frost-free double door refrigerator with inverter compressor.",
   highlights:["236L capacity","Frost free technology","Inverter compressor","5 star energy rating","Turbo Cool function"]},
  {id:22,name:"Prestige Iron 2400W",brand:"Prestige",cat:"Appliances",price:1499,mrp:2499,
   img:"https://images.unsplash.com/photo-1558171813-14cd9dcde3a8?w=400&q=80",
   rating:4.1,reviews:3200,off:40,badge:"Deal",
   desc:"Steam iron with non-stick soleplate and vertical steaming.",
   highlights:["2400W","Non-stick ceramic soleplate","Vertical steam burst","Anti-drip function","Self-cleaning system"]},

  /* ── SPORTS ── */
  {id:23,name:"Yonex Astrox 88S Badminton",brand:"Yonex",cat:"Sports",price:2999,mrp:4499,
   img:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80",
   rating:4.5,reviews:4200,off:33,badge:null,
   desc:"Attack-type racquet with graphite shaft for precision players.",
   highlights:["Graphite frame","Attack type","Slim shaft design","4U G5 weight","String tension: 24-27 lbs"]},
  {id:24,name:"Decathlon Trekking Backpack 70L",brand:"Decathlon",cat:"Sports",price:3499,mrp:5499,
   img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
   rating:4.4,reviews:5600,off:36,badge:null,
   desc:"70L trekking backpack with rain cover and adjustable hip belt.",
   highlights:["70L capacity","Rain cover included","Ventilated back","Padded shoulder straps","Hipbelt pockets"]},

  /* ── BOOKS ── */
  {id:25,name:"Atomic Habits – James Clear",brand:"Penguin",cat:"Books",price:349,mrp:599,
   img:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80",
   rating:4.7,reviews:31200,off:42,badge:"Bestseller",
   desc:"Proven framework for building good habits and breaking bad ones.",
   highlights:["Paperback | 320 pages","Publisher: Random House","ISBN 9780735211292","#1 NYT Bestseller","20+ Million copies sold"]},
  {id:26,name:"Rich Dad Poor Dad",brand:"Manjul",cat:"Books",price:299,mrp:399,
   img:"https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&q=80",
   rating:4.6,reviews:22000,off:25,badge:null,
   desc:"What the rich teach their kids about money that the poor and middle class do not.",
   highlights:["Paperback | 336 pages","Robert T. Kiyosaki","25th Anniversary Edition","30+ languages","#1 Personal Finance Book"]},

  /* ── GROCERY ── */
  {id:27,name:"Tata Tea Premium 1kg",brand:"Tata",cat:"Grocery",price:349,mrp:420,
   img:"https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=400&q=80",
   rating:4.3,reviews:22000,off:17,badge:null,
   desc:"Rich aromatic tea for a refreshing cup every time.",
   highlights:["1kg pack","Strong flavour blend","Vacuum sealed","Premium CTC leaves","No artificial additives"]},

  /* ── TOYS ── */
  {id:28,name:"LEGO Technic Bugatti Chiron",brand:"LEGO",cat:"Toys",price:14999,mrp:19999,
   img:"https://images.unsplash.com/photo-1560898532-92a9a5e3cfa2?w=400&q=80",
   rating:4.8,reviews:3200,off:25,badge:"Top Rated",
   desc:"Build the iconic Bugatti Chiron with 3599 pieces of pure engineering.",
   highlights:["3599 pieces","Age 16+","Working gearbox","Rubber compound tires","Detailed cockpit interior"]},

  /* ── AUTOMOTIVE ── */
  {id:29,name:"Vega Helmet Open Face",brand:"Vega",cat:"Automotive",price:1499,mrp:2499,
   img:"https://images.unsplash.com/photo-1558981033-0f0309284409?w=400&q=80",
   rating:4.2,reviews:8700,off:40,badge:null,
   desc:"ISI certified open face helmet with quick release visor.",
   highlights:["ISI certified","Inner sun visor","Quick release buckle","EPS thermoplastic shell","S/M/L/XL sizes"]},
  {id:30,name:"Bosch Car Vacuum Cleaner",brand:"Bosch",cat:"Automotive",price:2799,mrp:3999,
   img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
   rating:4.3,reviews:3100,off:30,badge:null,
   desc:"Powerful 12V car vacuum with HEPA filter and 5m cord.",
   highlights:["75W motor","HEPA filter","5m power cord","3 attachments included","Washable filter"]}
];

// ============================================================
// BRANDS
// ============================================================
const BRANDS = [
  {name:"Samsung",icon:"📱",tag:"Mobiles & TVs"},
  {name:"Apple",icon:"🍎",tag:"iPhone & Mac"},
  {name:"Nike",icon:"👟",tag:"Footwear"},
  {name:"Sony",icon:"🎧",tag:"Audio & TV"},
  {name:"Adidas",icon:"⚡",tag:"Sportswear"},
  {name:"Dyson",icon:"🌪",tag:"Home Appliances"},
  {name:"LEGO",icon:"🧱",tag:"Toys & Games"},
  {name:"Philips",icon:"💡",tag:"Appliances"},
  {name:"IKEA",icon:"🛋",tag:"Furniture"},
  {name:"Bosch",icon:"🔧",tag:"Tools & Auto"},
  {name:"L'Oreal",icon:"💄",tag:"Beauty"},
  {name:"Xiaomi",icon:"📲",tag:"Mobiles & More"}
];

// ============================================================
// REVIEWS DATABASE (per product)
// ============================================================
const REVIEWS = {
  default: [
    {name:"Ravi Kumar",avatar:"R",stars:5,date:"12 Mar 2024",text:"Absolutely love this product! Quality is top-notch and delivery was super fast. Highly recommended to everyone!",helpful:24},
    {name:"Priya Sharma",avatar:"P",stars:4,date:"28 Feb 2024",text:"Good value for money. Works exactly as described. Packaging was neat and the product arrived in perfect condition.",helpful:18},
    {name:"Arjun Singh",avatar:"A",stars:5,date:"15 Jan 2024",text:"Fantastic! Better than I expected. The build quality is solid and it performs brilliantly. Will buy again.",helpful:31},
    {name:"Meena Pillai",avatar:"M",stars:3,date:"3 Jan 2024",text:"Average product. Does what it says but nothing exceptional. Delivery took a bit longer than expected.",helpful:7}
  ]
};

// ============================================================
// STATE
// ============================================================
let cart = [];
let wishlist = new Set();
let currentSlide = 0;
let filteredProds = [...PRODUCTS];
let carAutoInterval;
let activeCategory = "For You";

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  buildBrands();
  buildDeals();
  buildLooking();
  renderProducts(PRODUCTS);
  initCarousel();
  startDealTimer(8*3600 + 42*60 + 15);
  updateCartUI();
  updateWishBadge();
  initNavbarScroll();
});

// ============================================================
// NAVBAR SCROLL EFFECT
// ============================================================
function initNavbarScroll() {
  window.addEventListener("scroll", () => {
    document.getElementById("mainNavbar").style.boxShadow =
      window.scrollY > 20 ? "0 2px 12px rgba(0,0,0,.25)" : "0 1px 6px rgba(0,0,0,.2)";
  });
}

// ============================================================
// CAROUSEL
// ============================================================
function initCarousel() {
  const track = document.getElementById("carTrack");
  const dotsEl = document.getElementById("carDots");
  const indEl = document.getElementById("indicatorDots");
  const total = track.children.length;

  for (let i=0;i<total;i++) {
    const d = document.createElement("div");
    d.className = "dot" + (i===0?" active":"");
    d.onclick = () => goSlide(i);
    dotsEl.appendChild(d);

    const id = document.createElement("div");
    id.className = "ind-dot" + (i===0?" active":"");
    id.onclick = () => goSlide(i);
    indEl.appendChild(id);
  }
  startCarAuto();
}

function startCarAuto() {
  clearInterval(carAutoInterval);
  carAutoInterval = setInterval(() => moveSlide(1), 4500);
}

function moveSlide(dir) {
  const track = document.getElementById("carTrack");
  const total = track.children.length;
  currentSlide = (currentSlide + dir + total) % total;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  updateCarDots();
  startCarAuto();
}

function goSlide(idx) {
  const track = document.getElementById("carTrack");
  currentSlide = idx;
  track.style.transform = `translateX(-${idx * 100}%)`;
  updateCarDots();
  startCarAuto();
}

function updateCarDots() {
  document.querySelectorAll(".dot").forEach((d,i) => d.classList.toggle("active", i===currentSlide));
  document.querySelectorAll(".ind-dot").forEach((d,i) => d.classList.toggle("active", i===currentSlide));
}

// ============================================================
// DEAL TIMER
// ============================================================
function startDealTimer(sec) {
  const tick = () => {
    if (sec<=0) return;
    sec--;
    const h = String(Math.floor(sec/3600)).padStart(2,"0");
    const m = String(Math.floor((sec%3600)/60)).padStart(2,"0");
    const s = String(sec%60).padStart(2,"0");
    const el = document.getElementById("dealTimer");
    if(el) el.textContent = `${h}:${m}:${s}`;
  };
  tick();
  setInterval(tick, 1000);
}

// ============================================================
// BUILD BRANDS
// ============================================================
function buildBrands() {
  const g = document.getElementById("brandsGrid");
  g.innerHTML = BRANDS.map(b => `
    <div class="brand-card" onclick="filterBrand('${b.name}')">
      <div class="brand-logo">${b.icon}</div>
      <div class="brand-name">${b.name}</div>
      <div class="brand-tag">${b.tag}</div>
    </div>`).join("");
}

function filterBrand(brand) {
  filteredProds = PRODUCTS.filter(p => p.brand === brand);
  document.getElementById("productsTitle").textContent = brand + ` (${filteredProds.length})`;
  renderProducts(filteredProds);
  document.getElementById("productsSection").scrollIntoView({behavior:"smooth"});
  toast(`Showing ${brand} products`, "info");
}

// ============================================================
// BUILD DEALS SCROLL
// ============================================================
function buildDeals() {
  const dealProds = [...PRODUCTS].sort((a,b) => b.off - a.off).slice(0,14);
  const sc = document.getElementById("dealsScroll");
  sc.innerHTML = dealProds.map(p => `
    <div class="deal-card" onclick="openProdModal(${p.id})">
      <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/110x110?text=Product'"/>
      <div class="deal-card-name">${p.name}</div>
      <div class="deal-card-price">₹${p.price.toLocaleString("en-IN")}</div>
      <div class="deal-card-off">${p.off}% off</div>
    </div>`).join("");
}

function scrollDeals(dir) {
  const sc = document.getElementById("dealsScroll");
  sc.scrollBy({left: dir*320, behavior:"smooth"});
}

// ============================================================
// BUILD LOOKING SCROLL
// ============================================================
function buildLooking() {
  const items = [...PRODUCTS].sort(() => Math.random()-.5).slice(0,12);
  const sc = document.getElementById("lookingScroll");
  sc.innerHTML = items.map(p => `
    <div class="look-card" onclick="openProdModal(${p.id})">
      <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/90x90?text=Item'"/>
      <div class="look-name">${p.name}</div>
      <div class="look-cat">${p.cat}</div>
    </div>`).join("");
}

function scrollLooking(dir) {
  const sc = document.getElementById("lookingScroll");
  sc.scrollBy({left: dir*320, behavior:"smooth"});
}

// ============================================================
// RENDER PRODUCTS
// ============================================================
function renderProducts(prods) {
  const grid = document.getElementById("productsGrid");
  if (!prods.length) {
    grid.innerHTML = `<div class="no-results"><i class="fas fa-search"></i><p>No products found for this search</p></div>`;
    return;
  }
  grid.innerHTML = prods.map(p => {
    const wished = wishlist.has(p.id);
    const badgeHtml = p.badge ? `<span class="prod-badge ${badgeClass(p.badge)}">${p.badge}</span>` : "";
    return `
    <div class="prod-card" id="pc-${p.id}">
      <div class="prod-img-wrap" onclick="openProdModal(${p.id})">
        ${badgeHtml}
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x200?text=${encodeURIComponent(p.name)}'"/>
        <button class="wish-btn ${wished?"wished":""}" onclick="toggleWish(event,${p.id})" title="${wished?"Remove from":"Add to"} Wishlist">
          <i class="fa${wished?"s":"r"} fa-heart"></i>
        </button>
      </div>
      <div class="prod-info">
        <div class="prod-brand">${p.brand}</div>
        <div class="prod-name" onclick="openProdModal(${p.id})">${p.name}</div>
        <div class="prod-rating-row">
          <span class="rating-pill"><i class="fas fa-star"></i> ${p.rating}</span>
          <span class="rating-count">(${p.reviews.toLocaleString("en-IN")})</span>
        </div>
        <div class="prod-price-row">
          <span class="price-now">₹${p.price.toLocaleString("en-IN")}</span>
          <span class="price-was">₹${p.mrp.toLocaleString("en-IN")}</span>
          <span class="price-off">${p.off}% off</span>
        </div>
        <div class="prod-card-actions">
          <button class="btn-cart" onclick="addToCart(event,${p.id})"><i class="fas fa-cart-plus"></i> Cart</button>
          <button class="btn-buy" onclick="buyNow(event,${p.id})"><i class="fas fa-bolt"></i> Buy</button>
        </div>
      </div>
    </div>`;
  }).join("");
}

function badgeClass(b) {
  if(!b) return "";
  if(b==="New"||b==="new") return "badge-new";
  if(b==="Deal") return "badge-sale";
  if(b==="Top Rated"||b==="Bestseller") return "badge-top";
  if(b==="Hot"||b==="Sale") return "badge-hot";
  return "badge-top";
}

// ============================================================
// SEARCH
// ============================================================
function handleSearch() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!q) { resetAll(); return; }
  filteredProds = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.cat.toLowerCase().includes(q)
  );
  document.getElementById("productsTitle").textContent = `"${q}" — ${filteredProds.length} results`;
  renderProducts(filteredProds);
  document.getElementById("productsSection").scrollIntoView({behavior:"smooth"});
}

document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key==="Enter") handleSearch();
});

// ============================================================
// CATEGORY FILTER
// ============================================================
function filterCat(el, cat) {
  if (el) {
    document.querySelectorAll(".cat-item").forEach(c => c.classList.remove("active"));
    el.classList.add("active");
  }
  activeCategory = cat;
  if (cat === "For You") {
    filteredProds = [...PRODUCTS];
    document.getElementById("productsTitle").textContent = "All Products";
  } else {
    filteredProds = PRODUCTS.filter(p => p.cat === cat);
    document.getElementById("productsTitle").textContent = `${cat} (${filteredProds.length})`;
  }
  renderProducts(filteredProds);
  document.getElementById("productsSection").scrollIntoView({behavior:"smooth"});
}

// ============================================================
// SORT
// ============================================================
function sortProducts() {
  const v = document.getElementById("sortSelect").value;
  let sorted = [...filteredProds];
  if (v==="priceLow") sorted.sort((a,b) => a.price-b.price);
  else if (v==="priceHigh") sorted.sort((a,b) => b.price-a.price);
  else if (v==="rating") sorted.sort((a,b) => b.rating-a.rating);
  else if (v==="discount") sorted.sort((a,b) => b.off-a.off);
  renderProducts(sorted);
}

// ============================================================
// RESET ALL
// ============================================================
function resetAll() {
  filteredProds = [...PRODUCTS];
  document.getElementById("productsTitle").textContent = "All Products";
  document.getElementById("searchInput").value = "";
  document.getElementById("sortSelect").value = "";
  document.querySelectorAll(".cat-item").forEach((c,i) => c.classList.toggle("active",i===0));
  renderProducts(PRODUCTS);
}

// ============================================================
// WISHLIST
// ============================================================
function toggleWish(e, id) {
  e.stopPropagation();
  const p = PRODUCTS.find(x => x.id===id);
  if (wishlist.has(id)) {
    wishlist.delete(id);
    toast(`Removed from Wishlist`, "info");
  } else {
    wishlist.add(id);
    toast(`❤️ ${p.name} added to Wishlist!`, "success");
  }
  updateWishBadge();
  renderProducts(filteredProds);
}

function updateWishBadge() {
  const el = document.getElementById("wishBadge");
  if(el) el.textContent = `${wishlist.size} item${wishlist.size!==1?"s":""}`;
}

function showWishlistPage() {
  if (!wishlist.size) { toast("Your wishlist is empty", "info"); return; }
  filteredProds = PRODUCTS.filter(p => wishlist.has(p.id));
  document.getElementById("productsTitle").textContent = `Wishlist (${filteredProds.length})`;
  renderProducts(filteredProds);
  document.getElementById("productsSection").scrollIntoView({behavior:"smooth"});
}

// ============================================================
// CART
// ============================================================
function addToCart(e, id) {
  e.stopPropagation();
  const p = PRODUCTS.find(x => x.id===id);
  if (!p) return;
  const ex = cart.find(x => x.id===id);
  if (ex) { ex.qty++; toast(`${p.name} qty updated`, "info"); }
  else { cart.push({...p, qty:1}); toast(`🛒 ${p.name} added to cart!`, "success"); }
  updateCartUI();
}

function buyNow(e, id) {
  addToCart(e, id);
  setTimeout(() => toggleCart(), 300);
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id!==id);
  updateCartUI();
  renderCartBody();
  toast("Item removed from cart", "info");
}

function changeQty(id, d) {
  const item = cart.find(x => x.id===id);
  if (!item) return;
  item.qty += d;
  if (item.qty<=0) { removeFromCart(id); return; }
  updateCartUI();
  renderCartBody();
}

function updateCartUI() {
  const total = cart.reduce((s,i) => s+i.qty, 0);
  const el = document.getElementById("cartBadge");
  const cnt = document.getElementById("cartItemCount");
  if(el) el.textContent = total;
  if(cnt) cnt.textContent = `(${total} item${total!==1?"s":""})`;
}

function renderCartBody() {
  const body = document.getElementById("cartBody");
  const foot = document.getElementById("cartFoot");
  const empty = document.getElementById("cartEmpty");
  if (!cart.length) {
    body.innerHTML = `
      <div class="cart-empty" id="cartEmpty">
        <i class="fas fa-shopping-cart"></i>
        <p>Your cart is empty!</p>
        <span>Add items to it now.</span>
      </div>`;
    if(foot) foot.style.display="none";
    return;
  }
  const subTotal = cart.reduce((s,i) => s + i.mrp*i.qty, 0);
  const nowTotal = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const discount = subTotal - nowTotal;
  const qty = cart.reduce((s,i) => s+i.qty, 0);

  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/72x72?text=Img'"/>
      <div class="ci-info">
        <div class="ci-brand">${item.brand}</div>
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${(item.price*item.qty).toLocaleString("en-IN")}</div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)"><i class="fas fa-minus"></i></button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)"><i class="fas fa-plus"></i></button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${item.id})" title="Remove"><i class="fas fa-trash-alt"></i></button>
    </div>`).join("");

  if(foot) {
    foot.style.display = "block";
    document.getElementById("psQty").textContent = qty;
    document.getElementById("psPriceSub").textContent = "₹" + subTotal.toLocaleString("en-IN");
    document.getElementById("psDiscount").textContent = "–₹" + discount.toLocaleString("en-IN");
    document.getElementById("psTotal").textContent = "₹" + nowTotal.toLocaleString("en-IN");
    document.getElementById("psSavings").textContent = "₹" + discount.toLocaleString("en-IN");
  }
}

function toggleCart() {
  const sb = document.getElementById("cartSidebar");
  const ov = document.getElementById("cartOverlay");
  const open = sb.classList.contains("open");
  if (!open) {
    renderCartBody();
    sb.classList.add("open");
    ov.classList.add("on");
    document.body.style.overflow="hidden";
  } else {
    sb.classList.remove("open");
    ov.classList.remove("on");
    document.body.style.overflow="";
  }
}

function placeOrder() {
  cart = [];
  updateCartUI();
  toggleCart();
  toast("🎉 Order placed successfully! Track in My Orders.", "success");
}

// ============================================================
// PRODUCT MODAL
// ============================================================
function openProdModal(id) {
  const p = PRODUCTS.find(x => x.id===id);
  if(!p) return;
  const reviews = REVIEWS[id] || REVIEWS.default;
  const wished = wishlist.has(id);

  document.getElementById("prodModalBody").innerHTML = `
    <div class="pm-img-col">
      <img class="pm-main-img" id="pmMain" src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/300x300?text=${encodeURIComponent(p.name)}'"/>
      <div class="pm-thumbs">
        ${[p.img,p.img,p.img].map((im,i)=>`<img class="pm-thumb ${i===0?"active":""}" src="${im}" onclick="swapImg(this,'${im}')" onerror="this.src='https://via.placeholder.com/58x58'"/>`).join("")}
      </div>
    </div>
    <div class="pm-info-col">
      <div class="pm-brand">${p.brand}</div>
      <div class="pm-name">${p.name}</div>
      <div class="pm-rating-row">
        <span class="rating-pill"><i class="fas fa-star"></i> ${p.rating}</span>
        <span class="rating-count">${p.reviews.toLocaleString("en-IN")} Ratings & Reviews</span>
      </div>
      <div class="pm-price-row">
        <span class="pm-price">₹${p.price.toLocaleString("en-IN")}</span>
        <span class="pm-mrp">₹${p.mrp.toLocaleString("en-IN")}</span>
        <span class="pm-off">${p.off}% off</span>
      </div>
      <div class="pm-emi">No cost EMI from ₹${Math.round(p.price/12).toLocaleString("en-IN")}/month</div>
      <div class="pm-delivery">
        <i class="fas fa-map-marker-alt"></i>
        <span>Deliver to <strong id="pmLocCity">Madurai 625001</strong> — <strong class="green">FREE delivery</strong> by Tomorrow</span>
      </div>
      <div class="pm-highlights">
        <h4>Highlights</h4>
        <ul>${p.highlights.map(h=>`<li>${h}</li>`).join("")}</ul>
      </div>
      <p class="pm-desc">${p.desc}</p>
      <div class="pm-actions">
        <button class="pm-btn-cart" onclick="addToCart(event,${p.id}); closeProdModal()"><i class="fas fa-cart-plus"></i> Add to Cart</button>
        <button class="pm-btn-buy" onclick="buyNow(event,${p.id}); closeProdModal()"><i class="fas fa-bolt"></i> Buy Now</button>
        <button class="pm-btn-cart" style="background:${wished?"#fff0f0":"#f0f4ff"};color:${wished?"#d32f2f":"#2874f0"};border:1.5px solid ${wished?"#d32f2f":"#2874f0"}" onclick="toggleWish(event,${p.id}); closeProdModal()">
          <i class="fa${wished?"s":"r"} fa-heart"></i> ${wished?"Wishlisted":"Wishlist"}
        </button>
      </div>
    </div>
    <!-- REVIEWS -->
    <div class="pm-reviews-section">
      <h4><i class="fas fa-comments" style="color:var(--pk)"></i> Customer Reviews & Ratings</h4>
      ${buildOverallRating(p, reviews)}
      <div class="reviews-grid">
        ${reviews.map(r => buildReviewCard(r)).join("")}
      </div>
    </div>`;

  document.getElementById("prodModalOverlay").classList.add("on");
  document.getElementById("prodModal").classList.add("open");
  document.body.style.overflow="hidden";

  // sync location
  const pmLoc = document.getElementById("pmLocCity");
  if(pmLoc) pmLoc.textContent = document.getElementById("locCity").textContent;
}

function swapImg(el, src) {
  document.getElementById("pmMain").src = src;
  document.querySelectorAll(".pm-thumb").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
}

function buildOverallRating(p, reviews) {
  const avg = p.rating;
  const counts = [5,4,3,2,1];
  const total = reviews.length;
  const dist = counts.map(s => ({s, n: reviews.filter(r=>r.stars===s).length}));
  return `
    <div class="overall-rating">
      <div>
        <div class="or-big">${avg}</div>
        <div class="or-stars">${"★".repeat(Math.round(avg))}${"☆".repeat(5-Math.round(avg))}</div>
        <div class="or-count">${p.reviews.toLocaleString("en-IN")} ratings</div>
      </div>
      <div class="or-bars">
        ${dist.map(d=>`
          <div class="or-bar-row">
            <span>${d.s}★</span>
            <div class="or-bar"><div class="or-bar-fill" style="width:${total?Math.round(d.n/total*100):0}%"></div></div>
            <span>${d.n}</span>
          </div>`).join("")}
      </div>
    </div>`;
}

function buildReviewCard(r) {
  const stars = "★".repeat(r.stars) + "☆".repeat(5-r.stars);
  return `
    <div class="review-card">
      <div class="rev-top">
        <div class="rev-avatar">${r.avatar}</div>
        <div><div class="rev-name">${r.name}</div><div class="rev-date">${r.date}</div></div>
      </div>
      <div class="rev-stars">${stars}</div>
      <div class="rev-text">${r.text}</div>
      <div class="rev-helpful">
        <span>Helpful?</span>
        <button onclick="this.textContent=parseInt(this.textContent)+1;this.style.color='var(--green)'">👍 ${r.helpful}</button>
      </div>
    </div>`;
}

function closeProdModal() {
  document.getElementById("prodModalOverlay").classList.remove("on");
  document.getElementById("prodModal").classList.remove("open");
  document.body.style.overflow="";
}

// ============================================================
// LOGIN MODAL
// ============================================================
function toggleLoginModal() {
  const m = document.getElementById("loginModal");
  const o = document.getElementById("loginOverlay");
  const open = m.classList.contains("open");
  m.classList.toggle("open",!open);
  o.classList.toggle("on",!open);
  document.body.style.overflow = open ? "" : "hidden";
}

function handleLogin() {
  const v = document.getElementById("loginInput").value.trim();
  if (!v) { toast("Please enter email or mobile number","error"); return; }
  const passRow = document.getElementById("lmPassRow");
  if (passRow.style.display==="none") {
    passRow.style.display="block";
    toast("Enter your password to continue","info");
    return;
  }
  toggleLoginModal();
  toast(`✅ Welcome back! Logged in as ${v.slice(0,8)}…`,"success");
  document.querySelector(".nav-label").closest(".nav-item").querySelector(".nav-label").textContent = v.slice(0,6)+"…";
}

// ============================================================
// LOCATION
// ============================================================
function toggleLocation() {
  const dd = document.getElementById("locationDropdown");
  const ov = document.getElementById("locOverlay");
  const show = dd.classList.contains("show");
  dd.classList.toggle("show",!show);
  ov.classList.toggle("show",!show);
}

function setCity(city, pin) {
  document.getElementById("locCity").textContent = `${city} ${pin}`;
  const pmLoc = document.getElementById("pmLocCity");
  if(pmLoc) pmLoc.textContent = `${city} ${pin}`;
  toggleLocation();
  toast(`📍 Delivery location set to ${city}`, "success");
}

function applyPin() {
  const pin = document.getElementById("pinInput").value.trim();
  if (!/^\d{6}$/.test(pin)) { toast("Enter a valid 6-digit pincode","error"); return; }
  document.getElementById("locCity").textContent = pin;
  toggleLocation();
  toast(`📍 Delivery pincode set to ${pin}`, "success");
}

// ============================================================
// ORDERS (mock)
// ============================================================
function showOrders() {
  toast("No recent orders. Start shopping! 🛍️", "info");
}

// ============================================================
// TOAST
// ============================================================
function toast(msg, type="info") {
  const wrap = document.getElementById("toastWrap");
  const el = document.createElement("div");
  const icons = {success:"✅",error:"❌",info:"ℹ️",warn:"⚠️"};
  el.className = `toast-msg ${type}`;
  el.innerHTML = `<span>${icons[type]||"ℹ️"}</span><span>${msg}</span>`;
  wrap.appendChild(el);
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

// ============================================================
// KEYBOARD ESC
// ============================================================
document.addEventListener("keydown", e => {
  if (e.key!=="Escape") return;
  closeProdModal();
  if(document.getElementById("cartSidebar").classList.contains("open")) toggleCart();
  if(document.getElementById("loginModal").classList.contains("open")) toggleLoginModal();
  if(document.getElementById("locationDropdown").classList.contains("show")) toggleLocation();
});
