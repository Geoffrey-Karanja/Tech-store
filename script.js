
const products = [
  {
    id: 1,
    name: "Mechanical Keyboard",
    description: "RGB backlight, hot-swappable switches, aluminum frame.",
    price: 129.99,
    img: "images/mechanical keyboard.jpg",
    category: "Accessories"
  },
  {
    id: 2,
    name: "Noise-Cancel Headphones",
    description: "Crystal clear audio, long battery life.",
    price: 199.99,
    img: "images/headphones.jpg",
    category: "Audio"
  },
  {
    id: 3,
    name: "4K Ultra-Wide Monitor",
    description: "Perfect for productivity, editing, and gaming.",
    price: 349.99,
    img: "images/image2.webp",
    category: "Displays"
  },
  {
    id: 4,
    name: "Wireless Mouse",
    description: "Ergonomic, high precision, long-lasting battery.",
    price: 49.99,
    img: "images/wireless mouse.jpg",
    category: "Accessories"
  }
];


const productsContainer = document.querySelector(".products");
const cartIcon = document.getElementById("cartIcon");
const cartCountEl = document.getElementById("cartCount");
const cartModal = document.createElement("div");
const cartItemsContainer = document.createElement("div");
const categoryFilter = document.getElementById("categoryFilter");
const productSearch = document.getElementById("productSearch");
const quickViewModal = document.getElementById("quickViewModal");
const quickViewImg = document.getElementById("quickViewImg");
const quickViewName = document.getElementById("quickViewName");
const quickViewDesc = document.getElementById("quickViewDesc");
const quickViewPrice = document.getElementById("quickViewPrice");
const quickViewAddCart = document.getElementById("quickViewAddCart");
const closeQuickView = document.getElementById("closeQuickView");


let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentQuickProduct = null;




function displayProducts(productsArray = products) {
  productsContainer.innerHTML = productsArray
    .map((product, index) => `
      <div class="product-card" data-id="${product.id}" data-aos="fade-up" data-aos-delay="${index * 150}">
        <img src="${product.img}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <button class="quick-view">Quick View</button>
        <button class="add-to-cart">Add to Cart</button>
      </div>
    `)
    .join('');
}
displayProducts();


function updateCartUI() {
  cartCountEl.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
  localStorage.setItem("cart", JSON.stringify(cart));
}




productsContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if(!card) return;
  const productId = parseInt(card.dataset.id);
  const product = products.find(p => p.id === productId);

  if(e.target.classList.contains("add-to-cart")) {
    const existing = cart.find(item => item.id === productId);
    if(existing) existing.quantity += 1;
    else cart.push({...product, quantity:1});
    updateCartUI();
    alert(`${product.name} added to cart!`);
  }

  if(e.target.classList.contains("quick-view")) {
    currentQuickProduct = product;
    quickViewImg.src = product.img;
    quickViewName.textContent = product.name;
    quickViewDesc.textContent = product.description;
    quickViewPrice.textContent = `$${product.price.toFixed(2)}`;
    quickViewModal.style.display = "flex";
  }
});


quickViewAddCart.addEventListener("click", () => {
  if(currentQuickProduct){
    const existing = cart.find(item => item.id === currentQuickProduct.id);
    if(existing) existing.quantity += 1;
    else cart.push({...currentQuickProduct, quantity:1});
    updateCartUI();
    quickViewModal.style.display = "none";
  }
});

closeQuickView.addEventListener("click", () => quickViewModal.style.display = "none");
window.addEventListener("click", e => {
  if(e.target === quickViewModal) quickViewModal.style.display = "none";
});


function filterAndDisplayProducts() {
  const category = categoryFilter.value;
  const search = productSearch.value.toLowerCase();

  const filtered = products.filter(p => {
    const matchCategory = category === "All" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search);
    return matchCategory && matchSearch;
  });

  displayProducts(filtered);
  AOS.refresh();
}
categoryFilter.addEventListener("change", filterAndDisplayProducts);
productSearch.addEventListener("input", filterAndDisplayProducts);
