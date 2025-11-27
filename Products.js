const products = [
  {id:1,name:"Stellar Mechanical Keyboard",description:"RGB backlight, hot-swappable switches, CNC aluminium frame.",price:129.99,img:"images/steller.webp",category:"keyboards",popularity:95},
  {id:2,name:"Aero Noise-Cancel Headphones",description:"Active noise cancellation, long battery life, plush ear cushions.",price:199.99,img:"images/noise cancelling.webp",category:"audio",popularity:120},
  {id:3,name:"Nova 4K Ultra-Wide Monitor",description:"34\" 3440x1440 curved panel, HDR, ultra-thin bezels.",price:549.00,img:"images/nova.jpg",category:"monitors",popularity:80},
  {id:4,name:"Orbit Wireless Mouse",description:"Ergonomic design, 2-year battery life, high precision sensor.",price:49.99,img:"images/orbit wireless.jpg",category:"accessories",popularity:85},
  {id:5,name:"Pulse TKL Keyboard",description:"Compact tenkeyless layout, hot-swap sockets, PBT keycaps.",price:109.50,img:"images/pulse tkl.jpeg",category:"keyboards",popularity:70},
  {id:6,name:"Echo Studio Speakers",description:"Studio-grade drivers for clear detail and deep bass.",price:279.00,img:"images/echo speakers.webp",category:"audio",popularity:60},
  {id:7,name:"Zen Portable Monitor 15\"",description:"Lightweight USB-C display for productivity on the go.",price:189.99,img:"images/zen portable.webp",category:"monitors",popularity:50},
  {id:8,name:"Nimbus Charging Pad",description:"Fast wireless charging, anti-slip surface, sleek design.",price:29.99,img:"images/nimbus charger.webp",category:"accessories",popularity:110},
  {id:9,name:"Glide Gaming Mouse",description:"Customizable RGB, adjustable DPI, ergonomic for long sessions.",price:59.99,img:"images/glide mouse.webp",category:"accessories",popularity:95},
  {id:10,name:"Lumen Desk Lamp",description:"Smart touch, adjustable brightness and color temperature.",price:39.99,img:"images/lumen desklamp.webp",category:"accessories",popularity:75},
  {id:11,name:"Aurora RGB Keyboard",description:"Full-size keyboard with macro keys and rainbow lighting.",price:129.00,img:"images/aurora.jpeg",category:"keyboards",popularity:88},
  {id:12,name:"Breeze Wireless Earbuds",description:"Compact true wireless, long battery life, water-resistant.",price:79.99,img:"images/breeze earbuds.webp",category:"audio",popularity:100},
  {id:13,name:"Pixel 2K Monitor",description:"27\" QHD display, IPS panel, sleek modern stand.",price:329.99,img:"images/Pixel-Density.jpg",category:"monitors",popularity:65},
  {id:14,name:"Aurora Gaming Mousepad",description:"Extended size, smooth surface, RGB underglow.",price:24.99,img:"images/aurora gamming.png",category:"accessories",popularity:80},
  {id:15,name:"Swift TKL Keyboard",description:"Mechanical TKL with hot-swap and premium switches.",price:115.00,img:"images/tkl keyboard.jpg",category:"keyboards",popularity:72},
  {id:16,name:"Harmony Speaker Set",description:"Wireless 2.1 speakers, deep bass, sleek design.",price:199.00,img:"images/harmony set.webp",category:"audio",popularity:68},
  {id:17,name:"Vibe Portable Monitor",description:"15\" USB-C display, lightweight, foldable stand.",price:179.99,img:"images/vibe portable.webp",category:"monitors",popularity:55},
  {id:18,name:"ChargeMate Wireless Pad",description:"Fast wireless charging, non-slip design, minimalist.",price:34.99,img:"images/wireless chargingpad.webp",category:"accessories",popularity:108},
  {id:19,name:"Titan Mechanical Keyboard",description:"Durable aluminium frame, RGB, hot-swappable.",price:139.99,img:"images/titan keyboard.webp",category:"keyboards",popularity:92},
  {id:20,name:"Sonic Noise-Cancel Headphones",description:"Over-ear, long battery, superior noise cancellation.",price:219.99,img:"images/sonic noisecancelling.webp",category:"audio",popularity:115},
  {id:21,name:"UltraWide Pro Monitor",description:"35\" 3440x1440, HDR, IPS panel.",price:579.00,img:"images/ultrawide pro.jpg",category:"monitors",popularity:78},
  {id:22,name:"Orbit Pro Mouse",description:"High precision sensor, ergonomic, long battery.",price:59.99,img:"images/orbit pro.jpg",category:"accessories",popularity:87},
  {id:23,name:"Edge TKL Keyboard",description:"Compact mechanical, hot-swap, PBT caps.",price:119.99,img:"images/edge tkl.jpg",category:"keyboards",popularity:68},
  {id:24,name:"Pulse Bluetooth Speaker",description:"Portable speaker, crisp sound, long battery.",price:69.99,img:"images/pulse bt.webp",category:"audio",popularity:98},
  {id:25,name:"Nova 2K Monitor",description:"27\" IPS display, QHD resolution.",price:329.99,img:"images/nova 2k.webp",category:"monitors",popularity:63},
  {id:26,name:"ZenPad Wireless Charger",description:"Fast charging, anti-slip surface, sleek.",price:29.99,img:"images/zen wireless.jpg",category:"accessories",popularity:107},
  {id:27,name:"Quantum Mechanical Keyboard",description:"RGB, hot-swap, premium build.",price:149.99,img:"images/quantum mechanical.webp",category:"keyboards",popularity:90},
  {id:28,name:"Wave Noise-Cancel Headphones",description:"Over-ear, excellent ANC, long battery.",price:239.99,img:"images/wave noise cancellation.jpg",category:"audio",popularity:118},
  {id:29,name:"Pro UltraWide Monitor",description:"34\" curved display, HDR10+, IPS panel.",price:569.00,img:"images/pro ultrawide.jpg",category:"monitors",popularity:76},
  {id:30,name:"Orbit X Mouse",description:"Wireless, ergonomic, long battery life.",price:69.99,img:"images/orbit x.jpg",category:"accessories",popularity:89},
  {id:31,name:"Pulse RGB Keyboard",description:"Mechanical, compact TKL, hot-swap, RGB.",price:124.99,img:"images/pulse rgb.JPG",category:"keyboards",popularity:74},
  {id:32,name:"Echo Mini Speaker",description:"Compact Bluetooth speaker, deep bass, portable.",price:59.99,img:"images/echo minispeaker.jpg",category:"audio",popularity:102}
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sortSelect");
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const modalAddCartBtn = document.getElementById("modalAddCart");
const closeModalBtn = document.querySelector(".close-modal");
const modalClose2 = document.getElementById("modalClose");
const cartCountEl = document.getElementById("cartCount");
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let quickProduct = null;
let activeCategory = "all";
let searchTerm = "";
let activeSort = "default";

function formatPrice(n){ return `$${Number(n).toFixed(2)}`; }
function escapeHtml(str){ if(!str) return ""; return str.replace(/[&<>"']/g,m=>({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m])); }
function updateCartBadge(){ const count = cart.reduce((s,i)=>s+(i.quantity||0),0); if(cartCountEl) cartCountEl.textContent = count; localStorage.setItem("cart", JSON.stringify(cart)); }

function renderProducts(list = products){
  if(!productGrid) return;
  productGrid.innerHTML = list.map((p,i)=>{
    const delay = (i%6)*70;
    return `
      <article class="product-card" data-id="${p.id}" data-aos="fade-up" data-aos-delay="${delay}">
        <div class="top-tag">#${p.id}</div>
        <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" />
        <div class="product-meta">
          <h3>${escapeHtml(p.name)}</h3>
          <p>${escapeHtml(p.description)}</p>
        </div>
        <div class="card-bottom">
          <div class="price">${formatPrice(p.price)}</div>
          <div class="card-actions">
            <button class="quick-view-btn" data-id="${p.id}">View</button>
            <button class="add-cart-btn" data-id="${p.id}">Add</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  if(window.AOS) AOS.refresh();
}

function applyFiltersAndRender(){
  let out = products.filter(p=>{
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if(activeSort === "low-high") out.sort((a,b)=>a.price-b.price);
  else if(activeSort === "high-low") out.sort((a,b)=>b.price-a.price);
  else if(activeSort === "popular") out.sort((a,b)=>b.popularity - a.popularity);

  renderProducts(out);
}

filterButtons.forEach(btn=>{
  btn.addEventListener("click",()=>{
    filterButtons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category || "all";
    applyFiltersAndRender();
  });
});

let searchTimeout = null;
if(searchInput){
  searchInput.addEventListener("input", e=>{
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(()=>{
      searchTerm = e.target.value;
      applyFiltersAndRender();
    }, 160);
  });
}

if(sortSelect){
  sortSelect.addEventListener("change", e=>{
    activeSort = e.target.value;
    applyFiltersAndRender();
  });
}

if(productGrid){
  productGrid.addEventListener("click", e=>{
    const quickBtn = e.target.closest(".quick-view-btn");
    const addBtn = e.target.closest(".add-cart-btn");
    if(quickBtn){
      const id = Number(quickBtn.dataset.id);
      openQuickView(id);
      return;
    }
    if(addBtn){
      const id = Number(addBtn.dataset.id);
      addToCartById(id,1);
      return;
    }
  });
}

function openQuickView(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  quickProduct = p;
  if(modalImage) modalImage.src = p.img;
  if(modalTitle) modalTitle.textContent = p.name;
  if(modalDesc) modalDesc.textContent = p.description;
  if(modalPrice) modalPrice.textContent = formatPrice(p.price);
  if(modal){
    modal.classList.add("active");
    modal.setAttribute("aria-hidden","false");
  }
}

if(closeModalBtn){
  closeModalBtn.addEventListener("click", ()=>{
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden","true");
  });
}

if(modalClose2){
  modalClose2.addEventListener("click", ()=>{
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden","true");
  });
}

window.addEventListener("click", e=>{
  if(e.target === modal){
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden","true");
  }
});

if(modalAddCartBtn){
  modalAddCartBtn.addEventListener("click", ()=>{
    if(!quickProduct) return;
    addToCartById(quickProduct.id,1);
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden","true");
  });
}

function addToCartById(id, qty=1){
  const product = products.find(p=>p.id===id);
  if(!product) return;
  const existing = cart.find(i=>i.id===id);
  if(existing){
    existing.quantity = (existing.quantity||0) + qty;
  } else {
    cart.push({ id:product.id, name:product.name, price:product.price, img:product.img, quantity:qty });
  }
  updateCartBadge();

  const btn = document.querySelector(`.add-cart-btn[data-id="${id}"]`);
  if(btn){
    const prev = btn.innerHTML;
    btn.innerHTML = 'Added ✓';
    btn.disabled = true;
    setTimeout(()=>{
      btn.innerHTML = prev;
      btn.disabled = false;
    }, 850);
  }
}

function removeFromCartById(id){
  cart = cart.filter(i=>i.id!==id);
  updateCartBadge();
}

function setQuantity(id, qty){
  const item = cart.find(i=>i.id===id);
  if(!item) return;
  item.quantity = Math.max(0, Math.floor(qty));
  if(item.quantity === 0) removeFromCartById(id);
  updateCartBadge();
}

if(hamburger){
  hamburger.addEventListener("click", ()=>navLinks.classList.toggle("nav-active"));
}

document.querySelectorAll(".nav-links a").forEach(a=>{
  a.addEventListener("click", ()=>navLinks.classList.remove("nav-active"));
});

document.addEventListener("DOMContentLoaded", ()=>{
  if(window.AOS){
    AOS.init({ duration:900, once:true, easing: 'ease-out-cubic' });
  }
  applyFiltersAndRender();
  updateCartBadge();

  const shopBtn = document.getElementById("shopAllBtn");
  if(shopBtn){
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting) shopBtn.classList.add("glow");
        else shopBtn.classList.remove("glow");
      });
    },{threshold:0.5});
    obs.observe(shopBtn);
  }
});

document.addEventListener("keydown", e=>{
  if(e.key === "Escape"){
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden","true");
  }
});
