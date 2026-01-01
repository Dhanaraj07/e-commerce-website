const thinks = [
  { id: 1,
    name: "Nubia Z70 Ultra 24GB + 1TB Black (Imported)",
    price: 93649, offerPrice: 60999,
    image: "nubia.jpg",
    description: "Nubia Z70 Ultra 5G 24GB + 1TB Black (Battery: 6150mAh, Display: 6.85 inch)."
  },
  { id: 2,
    name: "Fashionable Honor Magic6 Rsr 5G",
    price: 129455, offerPrice: 90999,
    image: "honor.jpg",
    description: "Honor Magic6 RSR 5G | 6.8 inch OLED | 24GB ROM | Battery: 5999 mAh."
  },
  { id: 3,
    name: "Samsung Galaxy Z Flip7 FE 5G",
    price: 89999, offerPrice: 39999,
    image: "samsung.jpg",
    description: "Galaxy Z Flip7 FE 5G (Black,128 GB ROM) (8 GB RAM) 4000 mAh Battery."
  },
  { id: 4,
    name: "Vivo X200 Pro 5G",
    price: 93900, offerPrice: 70999,
    image: "vivo.jpg",
    description: "Vivo X200 Pro 5G (16GB RAM, 512GB Storage) Cosmos Black (Display: 6.78 inch)."
  },
  { id: 5,
    name: "Asus ROG Phone 8 Pro",
    price: 94999, offerPrice: 70999,
    image: "asus.jpg",
    description: "Asus ROG 8 Pro 5G | 6.78-inch LTPO AMOLED | 24GB RAM | Battery: 5500 mAh."
  },
  { id: 6,
    name: "Apple iPhone 17 Pro Max",
    price: 149900, offerPrice: 120000,
    image: "iphone.jpg",
    description: "iPhone 17 Pro | Innovative design | Ultimate performance & battery life."
  },
  { id: 7,
    name: "Samsung Galaxy A55 5G",
    price: 48990, offerPrice: 35999,
    image: "a55.jpg",
    description: "Samsung Galaxy A55 5G (Iceblue, 8GB RAM, 256GB Storage) | AI | Metal Frame."
  },
  { id: 8,
    name: "OnePlus 13R",
    price: 47000, offerPrice: 38000,
    image: "1+.jpg",
    description: "OnePlus 13R | Smarter with OnePlus AI | 12GB RAM | 256GB Storage | Nebula Noir."
  },
  { id: 9,
    name: "Motorola Edge 50 Fusion 5G",
    price: 31500, offerPrice: 22999,
    image: "moto.jpg",
    description: "Motorola Edge 50 Fusion 5G (Hot Pink, 12GB RAM, 256GB Storage, 5000 mAh Battery)."
  },
  { id: 10,
    name: "realme NARZO 80 Pro 5G",
    price: 28000, offerPrice: 19999,
    image: "realme.jpg",
    description: "realme NARZO 80 Pro 5G (8GB+256GB) | 6000mAh Titan Battery | 80W Ultra Charge | IP69."
  }
];
const smartwatch = [
  { id: 11, 
    name: "HUAWEI Watch GT5 pro 46 mm - Smart watch",
    price: 39999, offerPrice: 19999,
    image: "huawei.jpg",
    description: "HUAWEI Watch GT Runner - Smartwatch with Scientific Running Program and Running Coach - Lightweight and Comfortable Sport Watch with up to 2 Weeks Battery Life - 46mm Black ."
  },
  { id: 12, 
    name: "Noise Pro 6 Max Smart Watch",
    price: 27450, offerPrice: 18999,
    image: "noise.jpg",
    description: "Noise Pro 6 Max Smart Watch Intelligent AI, Endless AI Watch Faces, AI Companion, 1.96” AMOLED, Stainless Steel Build, Built-in GPS, 5 ATM, EN2 Processor, for iOS & Android(Blue Titanium) ."
  },
  { id: 13, 
    name: "Fire-Boltt Hunter 51.1mm (2.01) HD Display",
    price: 17590, offerPrice: 10999,
    image: "fire.jpg",
    description: " Fire-Boltt Hunter 51.1mm (2.01) HD Display Buetooth Calling with Single Chipset, Metal Body Smartwatch  (Green Strap, Free Size)."
  },
  { id: 14, 
    name: "Google Pixel Watch 3 (45MM) Latest Model",
    price: 27450, offerPrice: 18999,
    image: "google.jpg",
    description: "Google Pixel Watch 3 (45MM) Latest Model - Android Smartwatch - BRILLIANT 45 MM DISPLAY  - Polished Silver Aluminum Case - Porcelain Band - LTE (Renewed) ."
  },
  { id: 15, 
    name: "Garmin Venu 3 Silver Stainless Steel ",
    price: 51628, offerPrice: 40999,
    image: "garmin.jpg",
    description: "Garmin Venu 3 Silver Stainless Steel Bezel 1.4-Inch AMOLED Touchscreen Display Smart Watch with 45mm Whitestone Case and Silicone Band ."
  },
  { id: 16, 
    name: "GKPLY Smart watch ",
    price: 51628, offerPrice: 40999,
    image: "gkply.jpg",
    description: "GKPLY Smart Watch for Men Women, 2.88 Inch Large Screen 4G + 64G High Configuration Max Smartwatch, Support Bluetooth GPS WiFi, Compatible with Android IOS."
  },
  { id: 17, 
    name: "Titan Heritage 1.43 Smart Watch",
    price: 25990, offerPrice: 17599,
    image: "titan.jpg",
    description: " Titan Heritage 1.43 AMOLED|60Hz|Stainless Steel|BT Calling|Working Crown|3D UI|Mens Smartwatch  (Black Strap, Free Size)."
  },
  { id: 18, 
    name: "AIUNIT Compatible Ionic Bands ",
    price: 27450, offerPrice: 20999,
    image: "fitbit.jpg",
    description: "AIUNIT Compatible Ionic Bands for Men Women Teens Kids Large Small, Strap Sport Accessory Wristband Design for Ionic Smart Watch ."
  }, 
  { id: 19, 
    name: "Samsung Galaxy Watch Ultra (2025)",
    price: 59999, offerPrice: 40999,
    image: "galaxy.jpg",
    description: "Samsung Galaxy Watch Ultra 2025 (47mm, LTE, Titanium Gray)| Upto 100h Battery| 3nm Processor| Dual GPS| Sapphire Glass| BP and ECG Monitor."
  },
  { id: 20, 
    name: "Apple Watch series 11",
    price: 46900, offerPrice: 35999,
    image: "apple.jpg",
    description: "Apple Watch Series 11 GPS |Retina display with wide‑angle OLEDs and LTPO3 |Bluetooth 5.3 | Dust resistance IP6X14 ."
  },
];

const perfumes = [
  { id: 21, 
    name: "British Sterling Him Reserve by Dana 3.8 oz Eau De perfum Spray for Men",
    price: 6390, offerPrice: 3979,
    image: "british.jpg",
    description: "This is a brand new 100% Authentic product made and sold by Dana Classic Fragrances. This is a brand new 100% Authentic product made and sold by Dana Classic Fragrances."
  },
  { id: 22, 
    name: "Lattafa Eclaire Long Lasting Perfume For Men & Women Eau De Parfum 100ml",
    price: 4000, offerPrice: 2999,
    image: "lattafa.jpg",
    description: "Lattafa Eclaire is a luxurious Eau De Parfum designed for both men and women, featuring a perfect blend of creamy vanilla, delicate florals, and warm musk.."
  },
  { id: 23, 
    name: "Armani Beauty GIORGIO ARMANI Emporio Stronger With You Vanilla",
    price: 46900, offerPrice: 35999,
    image: "armani.jpg",
    description: "Armani Beauty GIORGIO ARMANI Emporio Stronger With You Vanilla Eau De perfume Spray For Men (50Ml)- Keeps you fresh all day long -Spray 10 cms away from skin/fabric."
  },
  { id: 24, 
    name: "OUD ARABIA Dubai Voice Of The Soul(Strong, Woody)",
    price: 6990, offerPrice: 5490,
    image: "oud.jpg",
    description: "OUD ARABIA Dubai Voice Of The Soul - Eau De Parfume Liquid(Strong, Woody) (Unisex) - 100 Ml - Crafted with the world's rare ingredients."
  },
  { id: 25, 
    name: "Chopard Wish Oriental Liquid Eau De Parfum-30 Ml (For Women)",
    price: 4100, offerPrice: 2868,
    image: "chopard.jpg",
    description: "Chopard Wish Oriental Liquid Eau De Parfum-30 Ml (For Women) apply perfume before wearing clothes spray on your skin not clothes ."
  },
  { id: 26, 
    name: "Diesel Only The Brave Tatoo Eau De Parfum Spray For Men, 125ml - Wood, Spicy & Apple",
    price: 17687, offerPrice: 10399,
    image: "diesel.jpg",
    description: "Diesel Only The Brave Tatoo Eau de Parfum Spray for Men, 4.2 Ounce."
  },
  { id: 27, 
    name: "ISAK First Rain Perfume",
    price: 3200, offerPrice: 2755,
    image: "rain.jpg",
    description: "ISAK First Rain Unisex Perfume | Eau de Parfum | Premium Perfumes for Men, Women | Petrichor, Amber, Cedarwood | Fresh, Long Lasting, Travel Size - 50ml."
  },
  { id: 28, 
    name: "Jean Paul Gaultier La Belle Eau de Parfum",
    price: 10746, offerPrice: 9299,
    image: "jean.jpg",
    description: "Jean Paul Gaultier La Belle Eau de Parfum For Women - 100 ml - Let yourself be captivated by its charm."
  },
  { id: 29, 
    name: "Skinn By Titan",
    price: 2795, offerPrice: 2654,
    image: "skin.jpg",
    description: "Skinn By Titan | Raw Perfume - 100 Ml| Perfume For Man| Premium Fragrance| Grooming Essentials | Long Lasting Smell for Men |Fresh, Woody, Spicy |Eau De Parfum ."
  },
  { id: 30, 
    name: "Christian Dior Sauvage Eau de Parfum Spray For Men, 100 ml",
    price: 19999, offerPrice: 15850,
    image: "dior.jpg",
    description: "Christian Dior Sauvage Eau de Parfum Spray For Men, 100 ml -  Long Lasting Smell for Men - Fresh, Woody, Spicy."
  },
];
let buy = JSON.parse(localStorage.getItem("buy")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const chaseListDiv = document.getElementById("chase-list");
const watchListDiv = document.getElementById("watch-list");
const perfumeListDiv = document.getElementById("perfume-list");
const buyItemsDiv = document.getElementById("buy-items");
const buySummaryDiv = document.getElementById("buy-summary");
const wishlistCountSpan = document.getElementById("wishlist-count");
const buyCountSpan = document.getElementById("buy-count");
const watchlistDiv = document.getElementById("watchlist-items");
const checkoutBtn = document.querySelector(".checkout-btn");

function saveBuy() {
  localStorage.setItem("buy", JSON.stringify(buy));
  updateBuyCount();
  updateCartAndSummary();
}

function saveWishlist() {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistCount();
}

function updateBuyCount() {
  const total = buy.reduce((sum, item) => sum + (item.quantity || 0), 0);
  if (buyCountSpan) buyCountSpan.textContent = total || 0;
}

function updateWishlistCount() {
  if (wishlistCountSpan) wishlistCountSpan.textContent = wishlist.length;
}

function addToBuy(product) {
  const existingItem = buy.find(item => item.id === product.id);
  if (existingItem) existingItem.quantity++;
  else buy.push({ ...product, quantity: 1 });
  saveBuy();
  alert(`${product.name} added to cart 🛒`);
}

function removeFromBuy(productId) {
  buy = buy.filter(item => item.id !== productId);
  saveBuy();
}

function toggleWishlist(product, heartBtn) {
  const exists = wishlist.find(item => item.id === product.id);
  if (exists) {
    wishlist = wishlist.filter(item => item.id !== product.id);
    heartBtn.classList.remove("active");
    alert(`${product.name} removed from Wishlist 💔`);
  } else {
    wishlist.push(product);
    heartBtn.classList.add("active");
    alert(`${product.name} added to Wishlist ❤️`);
  }
  saveWishlist();
}

function removeFromWishlist(id) {
  wishlist = wishlist.filter(item => item.id !== id);
  saveWishlist();
  renderWatchlist();
}

function createProductCard(product) {
  const hasOffer = product.offerPrice && product.offerPrice < product.price;
  const discountPercent = hasOffer
    ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
    : 0;
  const priceHTML = hasOffer
    ? `<span class="old-price">₹${product.price.toLocaleString()}</span>
       <span class="offer-price">₹${product.offerPrice.toLocaleString()}</span>
       <span class="discount">⬇ ${discountPercent}% OFF</span>`
    : `<span class="offer-price">₹${product.price.toLocaleString()}</span>`;
  const card = document.createElement("div");
  card.classList.add("chase-card");
  card.innerHTML = `
    <div class="img-container">
      <img src="${product.image}" alt="${product.name}">
      <button class="heart-btn ${wishlist.some(w => w.id === product.id) ? "active" : ""}" data-id="${product.id}">❤️</button>
    </div>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p class="price">${priceHTML}</p>
    <button class="add-to-chase-btn" data-id="${product.id}">Add 🛒</button>
  `;
  card.querySelector(".add-to-chase-btn").addEventListener("click", () => addToBuy(product));
  card.querySelector(".heart-btn").addEventListener("click", e => toggleWishlist(product, e.target));
  return card;
}

function renderCollection(array, container) {
  if (!container) return;
  container.innerHTML = "";
  array.forEach(product => container.appendChild(createProductCard(product)));
}

function renderThinks() { renderCollection(thinks, chaseListDiv); }
function renderSmartwatches() { renderCollection(smartwatch, watchListDiv); }
function renderPerfumes() { renderCollection(perfumes, perfumeListDiv); }

function renderCart() {
  if (!buyItemsDiv) return;
  buyItemsDiv.innerHTML = "";

  if (buy.length === 0) {
    buyItemsDiv.innerHTML = "<p style='margin-left:10px;'>Your cart is empty 🛒</p>";
    return;
  }

  let subtotal = 0;
  buy.forEach(item => {
    subtotal += (item.offerPrice || item.price) * item.quantity;
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");
    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-details">
        <h4>${item.name}</h4>
        <p>Price: ₹${(item.offerPrice || item.price).toLocaleString()}</p>
        <div class="quantity-control">
          <button class="qty-btn minus" data-id="${item.id}">-</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn plus" data-id="${item.id}">+</button>
        </div>
        <p class="subtotal">Subtotal: ₹${((item.offerPrice || item.price) * item.quantity).toFixed(2)}</p>
        <button class="remove-btn" data-id="${item.id}"><i class="fa-solid fa-trash"></i> Delete</button>
      </div>
    `;
    buyItemsDiv.appendChild(itemDiv);
  });
  document.querySelectorAll(".plus").forEach(btn => btn.addEventListener("click", e => {
    const id = parseInt(e.target.dataset.id);
    const item = buy.find(i => i.id === id);
    if (item) item.quantity++;
    saveBuy();
  }));
  document.querySelectorAll(".minus").forEach(btn => btn.addEventListener("click", e => {
    const id = parseInt(e.target.dataset.id);
    const item = buy.find(i => i.id === id);
    if (item && item.quantity > 1) item.quantity--;
    saveBuy();
  }));
  document.querySelectorAll(".remove-btn").forEach(btn => btn.addEventListener("click", e => {
    const id = parseInt(e.target.dataset.id);
    removeFromBuy(id);
  }));
}

function renderWatchlist() {
  if (!watchlistDiv) return;
  watchlistDiv.innerHTML = "";
  if (wishlist.length === 0) {
    watchlistDiv.innerHTML = "<p style='margin-left: 10px;'>Your Wishlist is empty 🛒</p>";
    return;
  }
  wishlist.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("watchlist-card");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="price">₹${product.offerPrice.toLocaleString()}</p>
      <div class="btn-box">
        <button class="remove-btn" data-id="${product.id}">💔 Remove</button>
        <button class="cart-btn" data-id="${product.id}">Add to Cart 🛒</button>
      </div>
    `;
    watchlistDiv.appendChild(card);
  });
  document.querySelectorAll(".remove-btn").forEach(btn => btn.addEventListener("click", e => {
    const id = parseInt(e.target.dataset.id);
    removeFromWishlist(id);
  }));
  document.querySelectorAll(".cart-btn").forEach(btn => btn.addEventListener("click", e => {
    const id = parseInt(e.target.dataset.id);
    const product = wishlist.find(p => p.id === id);
    if (product) addToBuy(product);
  }));
}
function calculateTotal() {
  return buy.reduce((sum, item) => sum + (item.offerPrice || item.price) * item.quantity, 0);
}
function showSummary() {
  
  if (!buySummaryDiv) return;
  if (buy.length === 0) {
    buySummaryDiv.style.display = "none";
    return;
  }
  const totalPrice = buy.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountedPrice = buy.reduce((sum, item) => sum + ((item.offerPrice || item.price) * item.quantity), 0);
  const discount = totalPrice - discountedPrice;
  const total = discountedPrice;
  const saving = discount;
  buySummaryDiv.style.display = "block";
  buySummaryDiv.innerHTML = `
    <h3 style="color:#555; font-weight:600;">PRICE DETAILS</h3>
    <p>Price (${buy.length} ${buy.length > 1 ? "items" : "item"}) 
      <span style="float:right;">₹${totalPrice.toLocaleString()}</span></p>
    <p>Discount 
      <span style="float:right; color:green;">– ₹${discount.toLocaleString()}</span></p>
    <hr>
    <p style="font-weight:bold; font-size:18px;">
      Total Amount 
      <span style="float:right;">₹${total.toLocaleString()}</span>
    </p>
    <hr>
    <p style="color:green; font-weight:500;">
      You will save ₹${saving.toLocaleString()} on this order
    </p>
    <button class="checkout-btn" style="margin-top:10px;">Proceed to Payment</button>
  `;
  buySummaryDiv.querySelector(".checkout-btn").addEventListener("click", () => {
    showAddressForm(total);
  });
}
function showAddressForm(total) {
  const addressPopup = document.createElement("div");
  addressPopup.style.position = "fixed";
  addressPopup.style.top = "0";
  addressPopup.style.left = "0";
  addressPopup.style.width = "100%";
  addressPopup.style.height = "100%";
  addressPopup.style.background = "rgba(0,0,0,0.5)";
  addressPopup.style.display = "flex";
  addressPopup.style.alignItems = "center";
  addressPopup.style.justifyContent = "center";
  addressPopup.style.zIndex = "9999";
  addressPopup.innerHTML = `
    <div style="background:#fff; padding:25px; border-radius:10px; width:320px; box-shadow:0 4px 10px rgba(0,0,0,0.2); text-align:left;">
      <h3 style="text-align:center; color:#333;">Shipping Address</h3>
      <label>Full Name:</label>
      <input type="text" id="name" style="width:100%; padding:8px; margin:5px 0 10px; border:1px solid #ccc; border-radius:5px;" placeholder="Enter your name">
      
      <label>Address:</label>
      <textarea id="address" rows="3" style="width:100%; padding:8px; margin:5px 0 10px; border:1px solid #ccc; border-radius:5px;" placeholder="Enter your address"></textarea>
      
      <label>Phone:</label>
      <input type="tel" id="phone" style="width:100%; padding:8px; margin:5px 0 15px; border:1px solid #ccc; border-radius:5px;" placeholder="Enter phone number">
      
      <button id="confirmAddress" style="width:100%; background:#007bff; color:#fff; border:none; padding:10px; border-radius:5px; cursor:pointer;">
        Confirm & Pay ₹${total.toLocaleString()}
      </button>
      <button id="cancelAddress" style="width:100%; background:#ccc; margin-top:8px; border:none; padding:10px; border-radius:5px; cursor:pointer;">
        Cancel
      </button>
    </div>
  `;
  document.body.appendChild(addressPopup);
  addressPopup.querySelector("#confirmAddress").addEventListener("click", () => {
    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !address || !phone) {
      alert("⚠️ Please fill all fields before proceeding.");
      return;
    }
    document.body.removeChild(addressPopup);
    alert(`✅ Payment Successful!\n\nThank you, ${name}!\nYour order will be delivered to:\n${address}\n📞 ${phone}`);
    buy = [];
    saveBuy();
    updateCartAndSummary();
  });
  addressPopup.querySelector("#cancelAddress").addEventListener("click", () => {
    document.body.removeChild(addressPopup);
  });
}
function updateCartAndSummary() {
  renderCart();
  showSummary();
}
document.addEventListener("DOMContentLoaded", () => {
  if (chaseListDiv) renderThinks();
  if (watchListDiv) renderSmartwatches();
  if (perfumeListDiv) renderPerfumes();
  renderCart();
  renderWatchlist();
  updateBuyCount();
  updateWishlistCount();
  showSummary();
});