
// KALADHARA - Handmade Marketplace

const products = [
  // MANDALA ART
  {id:1,name:"Sacred Mandala Wall Art",category:"Mandala Art",price:2500,maker:"Asha Studio",tag:"HANDPAINTED",image:"images/product-sacred-mandala-wall-art.jpg",description:"Intricate patterns inspired by traditional sacred geometry."},
  {id:2,name:"Mandala Decorative Plate",category:"Mandala Art",price:1800,maker:"Nisha Creations",tag:"ARTISAN MADE",image:"images/product-mandala-decorative-plate.jpg",description:"Colourful hand-painted decorative artwork."},
  {id:3,name:"Mandala Coaster Set",category:"Mandala Art",price:950,maker:"Rupa Crafts",tag:"HANDCRAFTED",image:"images/product-mandala-coaster-set.jpg",description:"Delicate mandala designs on wooden coasters."},

  // NEWARI WOOD CARVING
  {id:4,name:"Peacock Carved Frame",category:"Newari Wood Carving",price:3500,maker:"Heritage Works",tag:"TRADITIONAL",image:"images/product-peacock-carved-frame.jpg",description:"Intricate peacock motifs carved into wood."},
  {id:5,name:"Heritage Jewellery Box",category:"Newari Wood Carving",price:2800,maker:"Suman Woodworks",tag:"HANDCARVED",image:"images/product-heritage-jewellery-box.jpg",description:"Decorative wooden storage with detailed carvings."},
  {id:6,name:"Traditional Window Decor",category:"Newari Wood Carving",price:4500,maker:"Bhaktapur Artisans",tag:"ARTISAN MADE",image:"images/product-traditional-window-decor.jpg",description:"Miniature design inspired by Newari architecture."},

  // TRADITIONAL POTTERY
  {id:7,name:"Earthform Ceramic Vase",category:"Traditional Pottery",price:1850,maker:"Asha Studio",tag:"HANDMADE",image:"images/product-earthform-ceramic-vase.jpg",description:"Hand-shaped vase with natural earthy finishes."},
  {id:8,name:"Terracotta Serving Bowl",category:"Traditional Pottery",price:1200,maker:"Mitti Works",tag:"NATURAL CLAY",image:"images/product-terracotta-serving-bowl.jpg",description:"Rustic clay bowl with a timeless finish."},
  {id:9,name:"Traditional Clay Lamp",category:"Traditional Pottery",price:450,maker:"Thimi Potters",tag:"TRADITIONAL",image:"images/product-traditional-clay-lamp.jpg",description:"Hand-shaped terracotta lamp for warm spaces."},

  // DHAKA WEAVING
  {id:10,name:"Dhaka Woven Tote",category:"Dhaka Weaving",price:1450,maker:"The Woven Edit",tag:"HANDWOVEN",image:"images/product-dhaka-woven-tote.jpg",description:"Traditional Dhaka patterns with a modern style."},
  {id:11,name:"Heritage Cushion Cover",category:"Dhaka Weaving",price:950,maker:"Thread & Tale",tag:"TRADITIONAL",image:"images/product-heritage-cushion-cover.jpg",description:"Colourful woven patterns for cosy interiors."},
  {id:12,name:"Dhaka Pattern Scarf",category:"Dhaka Weaving",price:1650,maker:"Himalayan Threads",tag:"ARTISAN WOVEN",image:"images/product-dhaka-pattern-scarf.jpg",description:"Traditional textile with beautiful woven details."},

  // LOKTA PAPER CRAFT
  {id:13,name:"Lokta Handmade Journal",category:"Lokta Paper Craft",price:650,maker:"Paper Tales",tag:"NATURAL PAPER",image:"images/product-lokta-handmade-journal.jpg",description:"Handmade paper journal with natural textures."},
  {id:14,name:"Himalayan Paper Lamp",category:"Lokta Paper Craft",price:1750,maker:"Light & Leaf",tag:"HANDCRAFTED",image:"images/product-himalayan-paper-lamp.jpg",description:"Delicate handmade paper with a warm glow."},
  {id:15,name:"Lokta Gift Box",category:"Lokta Paper Craft",price:850,maker:"Nature Notes",tag:"ECO FRIENDLY",image:"images/product-lokta-gift-box.jpg",description:"Beautiful handmade packaging for thoughtful gifts."},

  // METAL CRAFT
  {id:16,name:"Himalayan Singing Bowl",category:"Metal Craft",price:3800,maker:"Patan Metalworks",tag:"HANDHAMMERED",image:"images/product-himalayan-singing-bowl.jpg",description:"Traditional metal bowl with resonant tones."},
  {id:17,name:"Brass Decorative Statue",category:"Metal Craft",price:4500,maker:"Golden Heritage",tag:"ARTISAN MADE",image:"images/product-brass-decorative-statue.jpg",description:"Detailed brass sculpture inspired by heritage."},
  {id:18,name:"Handcrafted Incense Holder",category:"Metal Craft",price:1250,maker:"Patan Creations",tag:"HANDCRAFTED",image:"images/product-handcrafted-incense-holder.jpg",description:"Decorative metalwork for peaceful spaces."},

  // FELT CRAFT
  {id:19,name:"Felt Animal Friends",category:"Felt Craft",price:750,maker:"Little Wool Studio",tag:"WOOL FELT",image:"images/product-felt-animal-friends.jpg",description:"Colourful handmade woollen animal toys."},
  {id:20,name:"Wool Felt Flowers",category:"Felt Craft",price:550,maker:"Bloom & Wool",tag:"HANDMADE",image:"images/product-wool-felt-flowers.jpg",description:"Soft handmade flowers that never fade."},
  {id:21,name:"Handmade Felt Keychain",category:"Felt Craft",price:350,maker:"Woolly Wonders",tag:"NATURAL FIBRES",image:"images/product-handmade-felt-keychain.jpg",description:"Small colourful accessories crafted from wool."},

  // HIMALAYAN JEWELLERY & ACCESSORIES
  {id:22,name:"Himalayan Turquoise Ring",category:"Himalayan Jewellery & Accessories",price:2200,maker:"Himalayan Silver Studio",tag:"HANDCRAFTED",image:"images/product-himalayan-turquoise-ring.jpg",description:"Traditional silver ring featuring a beautiful turquoise stone."},
  {id:23,name:"Turquoise Stone Pendant",category:"Himalayan Jewellery & Accessories",price:1850,maker:"Mountain Treasures",tag:"ARTISAN MADE",image:"images/product-om-pendant.jpg",description:"Handmade pendant inspired by traditional Himalayan jewellery."},
  {id:24,name:"Himalayan Silver Bracelet",category:"Himalayan Jewellery & Accessories",price:2500,maker:"Tibetan Crafts",tag:"HANDCRAFTED",image:"images/product-himalayan-beaded-bracelet.jpg",description:"Decorative silver bracelet with turquoise detailing."}
];

const categories = [
  {name:"Mandala Art",image:"images/mandala-art.jpg",description:"Intricate patterns, spiritual beauty."},
  {name:"Newari Wood Carving",image:"images/newari-wood-carving.jpg",description:"Timeless artistry in wood."},
  {name:"Traditional Pottery",image:"images/traditional-pottery.jpg",description:"Earth shaped into art."},
  {name:"Dhaka Weaving",image:"images/dhaka-weaving.jpg",description:"Threads woven with heritage."},
  {name:"Lokta Paper Craft",image:"images/lokta-paper-craft.jpg",description:"Handmade paper, naturally beautiful."},
  {name:"Metal Craft",image:"images/metal-craft.jpg",description:"Traditional metalwork with intricate detail."},
  {name:"Felt Craft",image:"images/felt-craft.jpg",description:"Soft wool transformed into art."},
  {name:"Himalayan Jewellery & Accessories",image:"images/himalayan-jewellery.jpg",description:"Himalayan-inspired jewellery and timeless accessories."}
];

const artisans = [
  {
    id:1,name:"Amrita Shrestha",craft:"Traditional Pottery",
    location:"Bhaktapur, Nepal",image:"images/amrita-pottery.jpg",
    story:"Growing up in Bhaktapur, Amrita was surrounded by the beauty of traditional pottery. She developed a love for working with clay by watching skilled local potters shape everyday objects by hand. Over time, she learned to create her own pottery pieces, combining traditional techniques with simple contemporary designs. Today, she creates handmade bowls, vases and decorative pieces, hoping to keep Nepal's pottery heritage alive for future generations."
  },
  {
    id:2,name:"Ramesh Maharjan",craft:"Newari Wood Carving",
    location:"Lalitpur, Nepal",image:"images/ramesh-woodcarving.jpg",
    story:"Ramesh grew up in Lalitpur, a place known for its beautiful traditional wood carvings. Inspired by the detailed wooden windows and doors around him, he developed a passion for carving at an early age. He spent years learning how to transform ordinary pieces of wood into detailed artwork. Today, he creates decorative frames, jewellery boxes and traditional designs that celebrate Newari craftsmanship and Nepalese heritage."
  },
  {
    id:3,name:"Sita Tamang",craft:"Dhaka Weaving",
    location:"Kathmandu, Nepal",image:"images/sita-weaving.jpg",
    story:"Sita has always been fascinated by the colours and patterns of traditional Dhaka fabric. Inspired by Nepal's rich textile traditions, she developed her weaving skills and began creating her own handmade designs. Each piece reflects her patience, creativity and appreciation for traditional craftsmanship. Through scarves, bags and decorative textiles, she hopes to share the beauty of Dhaka weaving with people around the world."
  }
];

const workshops = [
  {id:1,name:"Introduction to Pottery",date:"20 December 2026",time:"10:00 AM",price:1200,place:"Bhaktapur",image:"images/workshop-pottery.jpg",description:"Explore the basics of shaping clay and create your own handmade pottery piece."},
  {id:2,name:"Handmade Felt Craft Workshop",date:"27 December 2026",time:"11:00 AM",price:1500,place:"Patan",image:"images/workshop-felt.jpg",description:"Learn to transform colourful wool into beautiful felt flowers and handmade decorations."},
  {id:3,name:"Traditional Wood Carving",date:"3 January 2027",time:"1:00 PM",price:1000,place:"Kathmandu",image:"images/workshop-wood-carving.jpg",description:"Discover traditional Newari wood carving techniques and create decorative designs."}
];

// SAVED BROWSER DATA
let cart = JSON.parse(localStorage.getItem("kaladharaCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("kaladharaWishlist") || "[]");
let user = JSON.parse(localStorage.getItem("kaladharaUser") || "null");
let activeCategory = "All";

const $ = id => document.getElementById(id);
const overlay = $("overlay");
const modalContent = $("modalContent");
const toast = $("toast");

function saveData() {
  localStorage.setItem("kaladharaCart", JSON.stringify(cart));
  localStorage.setItem("kaladharaWishlist", JSON.stringify(wishlist));
}
function money(amount) {
  return "Rs. " + amount.toLocaleString("en-IN");
}
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 2500);
}
function openModal(content) {
  modalContent.innerHTML = content;
  overlay.classList.add("open");
}
function closeModal() {
  overlay.classList.remove("open");
}
function updateHeader() {
  $("cartCount").textContent = cart.reduce((total,p) => total + p.qty, 0);
  $("wishCount").textContent = wishlist.length;
  $("accountButton").textContent = user ? user.name.split(" ")[0] : "Login";
}
function getProduct(id) {
  return products.find(p => p.id === Number(id));
}

// CATEGORIES
function renderCategories() {
  $("categoryGrid").innerHTML = categories.map(c => `
    <article class="category-card" data-category-card="${c.name}">
      <img src="${c.image}" alt="${c.name}" loading="lazy">
      <div><h3>${c.name}</h3><p>${c.description}</p></div>
    </article>
  `).join("");
}
$("categoryGrid").addEventListener("click", e => {
  const card = e.target.closest("[data-category-card]");
  if (!card) return;
  setCategory(card.dataset.categoryCard);
  $("shop").scrollIntoView({behavior:"smooth"});
});

// PRODUCTS
function renderProducts() {
  let list = products.filter(p => {
    const categoryMatch = activeCategory === "All" || p.category === activeCategory;
    const searchMatch = (p.name + p.category + p.maker).toLowerCase()
      .includes($("productSearch").value.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const sort = $("sortSelect").value;
  if (sort === "low") list.sort((a,b) => a.price-b.price);
  if (sort === "high") list.sort((a,b) => b.price-a.price);

  $("productGrid").innerHTML = list.length ? list.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.tag}</span>
        <div class="product-actions">
          <button data-details="${p.id}">View details</button>
          <button data-wish="${p.id}">${wishlist.includes(p.id) ? "♥ Saved" : "♡ Wishlist"}</button>
          <button data-add="${p.id}">Add +</button>
        </div>
      </div>
      <div class="product-info">
        <div><h3>${p.name}</h3><p>${p.category} · ${p.maker}</p></div>
        <span class="price">${money(p.price)}</span>
      </div>
    </article>
  `).join("") : `<p class="empty-state">No products found. Try another search.</p>`;
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.category === category)
  );
  renderProducts();
}

$("filters").addEventListener("click", e => {
  const button = e.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});
$("sortSelect").addEventListener("change", renderProducts);
$("productSearch").addEventListener("input", renderProducts);

$("productGrid").addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  const wish = e.target.closest("[data-wish]");
  const details = e.target.closest("[data-details]");
  if (add) addToCart(add.dataset.add);
  if (wish) toggleWishlist(wish.dataset.wish);
  if (details) showProduct(details.dataset.details);
});

function showProduct(id) {
  const p = getProduct(id);
  openModal(`
    <div class="modal-product">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <p class="eyebrow">${p.category} · ${p.maker}</p>
        <h2 id="modalTitle">${p.name}</h2>
        <h3>${money(p.price)}</h3>
        <p>${p.description}</p>
        <p>Handmade with care by ${p.maker}.</p>
        <div class="modal-actions">
          <button class="button button-dark" id="detailAdd">Add to bag</button>
          <button class="button button-outline" id="detailWish">♡ Wishlist</button>
        </div>
      </div>
    </div>
  `);
  $("detailAdd").onclick = () => { addToCart(id); closeModal(); };
  $("detailWish").onclick = () => { toggleWishlist(id); closeModal(); };
}

// CART
function addToCart(id) {
  const product = getProduct(id);
  const item = cart.find(p => p.id === product.id);
  if (item) item.qty++;
  else cart.push({...product,qty:1});
  saveData();
  updateHeader();
  notify("Added to your shopping bag!");
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === Number(id));
  if (!item) return;
  item.qty += amount;
  if (item.qty <= 0) cart = cart.filter(p => p.id !== Number(id));
  saveData();
  showCart();
  updateHeader();
}

function removeCartItem(id) {
  cart = cart.filter(p => p.id !== Number(id));
  saveData();
  showCart();
  updateHeader();
}

function showCart() {
  const total = cart.reduce((sum,p) => sum + p.price*p.qty, 0);
  openModal(`
    <p class="eyebrow">YOUR SELECTION</p>
    <h2 id="modalTitle">Your shopping bag.</h2>
    ${cart.length ? cart.map(p => `
      <div class="cart-row">
        <div><strong>${p.name}</strong><br>${money(p.price)}</div>
        <div class="qty-control">
          <button data-minus="${p.id}">−</button>
          ${p.qty}
          <button data-plus="${p.id}">+</button>
          <button data-remove="${p.id}">×</button>
        </div>
      </div>
    `).join("") : "<p>Your bag is waiting for something meaningful.</p>"}
    <div class="cart-row"><strong>Total</strong><strong>${money(total)}</strong></div>
    ${cart.length ? `<button class="button button-dark" id="checkoutButton">Proceed to checkout ↗</button>` : ""}
  `);
}

modalContent.addEventListener("click", e => {
  if (e.target.dataset.plus) changeQuantity(e.target.dataset.plus,1);
  if (e.target.dataset.minus) changeQuantity(e.target.dataset.minus,-1);
  if (e.target.dataset.remove) removeCartItem(e.target.dataset.remove);
  if (e.target.id === "checkoutButton") checkout();
});
$("cartButton").addEventListener("click", showCart);

// CHECKOUT
function checkout() {
  if (!user) {
    notify("Please log in before checkout.");
    showAccount();
    return;
  }
  if (!cart.length) return;

  openModal(`
    <p class="eyebrow">ALMOST THERE</p>
    <h2 id="modalTitle">Checkout.</h2>
    <p>Enter your delivery details to place a demo order.</p>
    <form id="checkoutForm">
      <label for="deliveryName">Full name</label>
      <input id="deliveryName" value="${user.name}" required>
      <label for="deliveryPhone">Phone number</label>
      <input id="deliveryPhone" type="tel" required placeholder="Your phone number">
      <label for="deliveryAddress">Delivery address</label>
      <textarea id="deliveryAddress" required placeholder="Your complete address"></textarea>
      <label for="paymentMethod">Payment method</label>
      <select id="paymentMethod">
        <option>Cash on delivery (demo)</option>
        <option>Online payment (demo only)</option>
      </select>
      <p>Total: <strong>${money(cart.reduce((s,p) => s+p.price*p.qty,0))}</strong></p>
      <button class="button button-dark" type="submit">Place demo order ↗</button>
    </form>
  `);

  $("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    const order = {
      number:"KAL" + Date.now().toString().slice(-7),
      customer:$("deliveryName").value,
      phone:$("deliveryPhone").value,
      address:$("deliveryAddress").value,
      items:cart,
      total:cart.reduce((s,p) => s+p.price*p.qty,0),
      date:new Date().toLocaleDateString()
    };

    const orders = JSON.parse(localStorage.getItem("kaladharaOrders") || "[]");
    orders.push(order);
    localStorage.setItem("kaladharaOrders", JSON.stringify(orders));
    cart = [];
    saveData();
    updateHeader();

    openModal(`
      <p class="eyebrow">ORDER CONFIRMED</p>
      <h2 id="modalTitle">Thank you, ${order.customer}!</h2>
      <p>Your demo order has been recorded in this browser.</p>
      <p>Order reference: <strong>${order.number}</strong></p>
      <p>Total: <strong>${money(order.total)}</strong></p>
      <button class="button button-dark" id="doneButton">Continue exploring</button>
    `);
    $("doneButton").onclick = closeModal;
  });
}

// WISHLIST
function toggleWishlist(id) {
  id = Number(id);
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    notify("Removed from wishlist.");
  } else {
    wishlist.push(id);
    notify("Added to wishlist!");
  }
  saveData();
  updateHeader();
  renderProducts();
}

function showWishlist() {
  const items = products.filter(p => wishlist.includes(p.id));
  openModal(`
    <p class="eyebrow">YOUR FAVOURITES</p>
    <h2 id="modalTitle">Your wishlist.</h2>
    ${items.length ? items.map(p => `
      <div class="result-card">
        <img src="${p.image}" alt="${p.name}">
        <div><h3>${p.name}</h3><p>${money(p.price)}</p>
          <button class="filter" data-wish-remove="${p.id}">Remove</button>
          <button class="filter" data-wish-add="${p.id}">Add to bag</button>
        </div>
      </div>
    `).join("") : "<p>You haven't saved any products yet.</p>"}
  `);
}
$("wishlistButton").addEventListener("click", showWishlist);

modalContent.addEventListener("click", e => {
  if (e.target.dataset.wishRemove) toggleWishlist(e.target.dataset.wishRemove);
  if (e.target.dataset.wishAdd) {
    addToCart(e.target.dataset.wishAdd);
    closeModal();
  }
});

// ARTISANS
function renderArtisans() {
  $("artisanGrid").innerHTML = artisans.map(a => `
    <article class="artisan-card">
      <img src="${a.image}" alt="${a.name}" loading="lazy">
      <div>
        <span>${a.craft.toUpperCase()}</span>
        <h3>${a.name}</h3>
        <p>${a.location}</p>
        <button data-artisan="${a.id}">Discover their story ↗</button>
      </div>
    </article>
  `).join("");
}

$("artisanGrid").addEventListener("click", e => {
  const button = e.target.closest("[data-artisan]");
  if (!button) return;
  const a = artisans.find(item => item.id === Number(button.dataset.artisan));
  const made = products.filter(p => p.category === a.craft);

  openModal(`
    <p class="eyebrow">MEET THE MAKER</p>
    <h2 id="modalTitle">${a.name}</h2>
    <p><strong>${a.craft}</strong> · ${a.location}</p>
    <p>${a.story}</p>
    <h3>Creations by ${a.name}</h3>
    ${made.map(p => `
      <div class="result-card">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <h3>${p.name}</h3>
          <p>${money(p.price)}</p>
          <button class="filter" data-maker-product="${p.id}">View product</button>
        </div>
      </div>
    `).join("")}
  `);
});

modalContent.addEventListener("click", e => {
  if (e.target.dataset.makerProduct) showProduct(e.target.dataset.makerProduct);
});

// WORKSHOPS
function renderWorkshops() {
  $("workshopGrid").innerHTML = workshops.map(w => `
    <article class="workshop-card">
      <img src="${w.image}" alt="${w.name}" loading="lazy">
      <div>
        <p class="eyebrow">${w.place.toUpperCase()}</p>
        <h3>${w.name}</h3>
        <p>${w.description}</p>
        <p>
          <strong>Date:</strong> ${w.date}<br>
          <strong>Time:</strong> ${w.time}<br>
          <strong>Fee:</strong> ${money(w.price)}
        </p>
        <button class="button button-dark" type="button" data-register="${w.id}">Register now ↗</button>
      </div>
    </article>
  `).join("");
}

$("workshopGrid").addEventListener("click", e => {
  const button = e.target.closest("[data-register]");
  if (!button) return;
  const workshop = workshops.find(w => w.id === Number(button.dataset.register));
  if (workshop) showWorkshopRegistration(workshop);
});

function showWorkshopRegistration(workshop) {
  openModal(`
    <p class="eyebrow">JOIN OUR WORKSHOP</p>
    <h2 id="modalTitle">Workshop registration.</h2>
    <div class="workshop-registration-details">
      <h3>${workshop.name}</h3>
      <p><strong>Date:</strong> ${workshop.date}</p>
      <p><strong>Time:</strong> ${workshop.time}</p>
      <p><strong>Location:</strong> ${workshop.place}</p>
      <p><strong>Workshop fee:</strong> ${money(workshop.price)}</p>
    </div>
    <form id="workshopRegistrationForm">
      <label for="workshopName">Full name</label>
      <input id="workshopName" type="text" placeholder="Enter your full name" required>
      <label for="workshopEmail">Email address</label>
      <input id="workshopEmail" type="email" placeholder="Enter your email" required>
      <label for="workshopPhone">Phone number</label>
      <input id="workshopPhone" type="tel" placeholder="Enter your phone number" required>
      <button class="button button-dark" type="submit">Submit Registration ↗</button>
    </form>
  `);

  $("workshopRegistrationForm").addEventListener("submit", e => {
    e.preventDefault();
    const registration = {
      id:Date.now(),
      workshopId:workshop.id,
      workshopName:workshop.name,
      participantName:$("workshopName").value.trim(),
      email:$("workshopEmail").value.trim().toLowerCase(),
      phone:$("workshopPhone").value.trim(),
      date:workshop.date,
      time:workshop.time,
      place:workshop.place,
      fee:workshop.price,
      registeredOn:new Date().toLocaleDateString()
    };

    const registrations = JSON.parse(localStorage.getItem("kaladharaRegistrations") || "[]");
    registrations.push(registration);
    localStorage.setItem("kaladharaRegistrations", JSON.stringify(registrations));

    openModal(`
      <p class="eyebrow">REGISTRATION SUCCESSFUL</p>
      <h2 id="modalTitle">You're on the list!</h2>
      <p>Thank you, ${registration.participantName}.</p>
      <p>Your registration for <strong>${registration.workshopName}</strong> has been saved successfully.</p>
      <p><strong>Date:</strong> ${registration.date}</p>
      <p><strong>Time:</strong> ${registration.time}</p>
      <p><strong>Location:</strong> ${registration.place}</p>
      <p><strong>Fee:</strong> ${money(registration.fee)}</p>
      <p class="small-note">This is a demo registration. No actual payment or booking is made.</p>
      <button class="button button-dark" id="registrationDone">Continue exploring</button>
    `);
    $("registrationDone").onclick = closeModal;
  });
}

// GIFT FINDER
$("giftButton").addEventListener("click", showGiftFinder);

function showGiftFinder() {
  openModal(`
    <p class="eyebrow">PERSONALIZED GIFT FINDER</p>
    <h2 id="modalTitle">Let's find their perfect gift.</h2>
    <p>Tell us a little about the person and occasion.</p>
    <form id="giftForm">
      <label for="giftRecipient">Who is the gift for?</label>
      <select id="giftRecipient">
        <option>Friend</option><option>Family</option><option>Partner</option>
        <option>Colleague</option><option>Myself</option>
      </select>
      <label for="giftOccasion">What's the occasion?</label>
      <select id="giftOccasion">
        <option>Birthday</option><option>Wedding</option><option>Anniversary</option>
        <option>Festival</option><option>Thank you</option><option>Just because</option>
      </select>
      <label for="giftBudget">Your budget</label>
      <select id="giftBudget">
        <option value="1000">Under Rs. 1,000</option>
        <option value="1500">Under Rs. 1,500</option>
        <option value="2500">Under Rs. 2,500</option>
        <option value="5000">Under Rs. 5,000</option>
      </select>
      <label for="giftStyle">Preferred craft</label>
      <select id="giftStyle">
        <option value="All">Surprise me</option>
        <option value="Mandala Art">Mandala Art</option>
        <option value="Newari Wood Carving">Newari Wood Carving</option>
        <option value="Traditional Pottery">Traditional Pottery</option>
        <option value="Dhaka Weaving">Dhaka Weaving</option>
        <option value="Lokta Paper Craft">Lokta Paper Craft</option>
        <option value="Metal Craft">Metal Craft</option>
        <option value="Felt Craft">Felt Craft</option>
        <option value="Himalayan Jewellery & Accessories">Himalayan Jewellery & Accessories</option>
      </select>
      <button class="button button-dark" type="submit">Find my gifts ↗</button>
    </form>
  `);

  $("giftForm").addEventListener("submit", e => {
    e.preventDefault();
    const budget = Number($("giftBudget").value);
    const style = $("giftStyle").value;
    let matches = products.filter(p =>
      p.price <= budget && (style === "All" || p.category === style)
    );
    if (!matches.length) matches = products.filter(p => p.price <= budget);

    modalContent.innerHTML = `
      <p class="eyebrow">YOUR PERSONALIZED SELECTION</p>
      <h2 id="modalTitle">Thoughtful gifts, chosen for you.</h2>
      <p>For a ${$("giftRecipient").value.toLowerCase()} · ${$("giftOccasion").value}</p>
      ${matches.length ? matches.map(p => `
        <div class="result-card">
          <img src="${p.image}" alt="${p.name}">
          <div><h3>${p.name}</h3><p>${money(p.price)}</p>
            <button class="filter" data-gift-product="${p.id}">View product ↗</button>
          </div>
        </div>
      `).join("") : "<p>No matching products found. Try a higher budget.</p>"}
      <button class="button button-outline" id="giftAgain">Try again</button>
    `;
    $("giftAgain").onclick = showGiftFinder;
  });
}

modalContent.addEventListener("click", e => {
  if (e.target.dataset.giftProduct) showProduct(e.target.dataset.giftProduct);
});

// ACCOUNT: REGISTER AND LOGIN
$("accountButton").addEventListener("click", showAccount);

function showAccount() {
  if (user) {
    openModal(`
      <p class="eyebrow">YOUR ACCOUNT</p>
      <h2 id="modalTitle">Welcome, ${user.name}.</h2>
      <p>Email: ${user.email}</p>
      <button class="button button-outline" id="viewOrders">My orders</button>
      <button class="button button-dark" id="logoutButton">Log out</button>
    `);
    return;
  }

  openModal(`
    <p class="eyebrow">WELCOME TO KALADHARA</p>
    <h2 id="modalTitle">Create your account.</h2>
    <div class="account-tabs">
      <button class="filter active" id="registerTab">Register</button>
      <button class="filter" id="loginTab">Login</button>
    </div>
    <form id="accountForm">
      <div id="nameField">
        <label for="accountName">Your name</label>
        <input id="accountName" required>
      </div>
      <label for="accountEmail">Email address</label>
      <input id="accountEmail" type="email" required>
      <label for="accountPassword">Password</label>
      <input id="accountPassword" type="password" minlength="6" required>
      <button class="button button-dark" type="submit" id="accountSubmit">Create account ↗</button>
    </form>
    <p class="small-note">Demo account only. Do not use a real or reused password.</p>
  `);

  let mode = "register";

  function setMode(next) {
    mode = next;
    $("nameField").style.display = mode === "register" ? "block" : "none";
    $("accountName").required = mode === "register";
    $("accountSubmit").textContent = mode === "register" ? "Create account ↗" : "Login ↗";
    $("registerTab").classList.toggle("active", mode === "register");
    $("loginTab").classList.toggle("active", mode === "login");
    $("modalTitle").textContent = mode === "register" ? "Create your account." : "Welcome back.";
  }

  $("registerTab").onclick = () => setMode("register");
  $("loginTab").onclick = () => setMode("login");

  $("accountForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = $("accountEmail").value.trim().toLowerCase();
    const password = $("accountPassword").value;
    const accounts = JSON.parse(localStorage.getItem("kaladharaAccounts") || "[]");

    if (mode === "register") {
      if (accounts.some(a => a.email === email)) {
        notify("An account with this email already exists.");
        return;
      }
      const newUser = {
        name:$("accountName").value.trim(),
        email,
        password
      };
      accounts.push(newUser);
      localStorage.setItem("kaladharaAccounts", JSON.stringify(accounts));
      user = {name:newUser.name,email:newUser.email};
    } else {
      const found = accounts.find(a => a.email === email && a.password === password);
      if (!found) {
        notify("Email or password is incorrect.");
        return;
      }
      user = {name:found.name,email:found.email};
    }

    localStorage.setItem("kaladharaUser", JSON.stringify(user));
    updateHeader();
    closeModal();
    notify("Welcome to KALADHARA!");
  });
}

modalContent.addEventListener("click", e => {
  if (e.target.id === "logoutButton") {
    user = null;
    localStorage.removeItem("kaladharaUser");
    updateHeader();
    closeModal();
    notify("You have logged out.");
  }
  if (e.target.id === "viewOrders") showOrders();
});

function showOrders() {
  const orders = JSON.parse(localStorage.getItem("kaladharaOrders") || "[]")
    .filter(o => o.customer === user.name);

  openModal(`
    <p class="eyebrow">YOUR PURCHASE HISTORY</p>
    <h2 id="modalTitle">My orders.</h2>
    ${orders.length ? orders.map(o => `
      <div class="cart-row">
        <div><strong>${o.number}</strong><br>${o.date}</div>
        <strong>${money(o.total)}</strong>
      </div>
    `).join("") : "<p>You haven't placed any demo orders yet.</p>"}
  `);
}

// CONTACT FORM
$("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const messages = JSON.parse(localStorage.getItem("kaladharaMessages") || "[]");
  messages.push({
    name:$("contactName").value,
    email:$("contactEmail").value,
    message:$("contactMessage").value,
    date:new Date().toLocaleDateString()
  });
  localStorage.setItem("kaladharaMessages", JSON.stringify(messages));
  e.target.reset();
  notify("Your demo message has been saved!");
});

// NEWSLETTER SECTION REMOVED

// MOBILE MENU
$("menuToggle").addEventListener("click", () => {
  $("mainNav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => $("mainNav").classList.remove("open"));
});

// SEARCH BUTTON
$("searchButton").addEventListener("click", () => {
  $("shop").scrollIntoView({behavior:"smooth"});
  $("productSearch").focus();
});

// MODAL CONTROLS
$("modalClose").addEventListener("click", closeModal);
overlay.addEventListener("click", e => {
  if (e.target === overlay) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// INITIALIZE WEBSITE
renderCategories();
renderProducts();
renderArtisans();
renderWorkshops();
updateHeader();
